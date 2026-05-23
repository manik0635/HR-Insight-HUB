import dbHelper from '../config/dbHelper.js';

/**
 * Fetch all leaves with filters (date range, type, status, employee)
 */
export async function getLeaves(req, res) {
  try {
    const { fromDate, toDate, leaveType, status, employeeName, employeeId } = req.query;
    
    // Fetch all leaves from database
    let leaves = await dbHelper.find('Leave');
    
    // Security check: Standard Employees can only see their own leaves
    if (req.user.role === 'Employee') {
      const emp = await dbHelper.findOne('Employee', { userId: req.user.id });
      if (!emp) {
        return res.status(200).json({ success: true, count: 0, data: [] });
      }
      leaves = leaves.filter(l => l.employeeId === emp._id);
    } else if (employeeId) {
      leaves = leaves.filter(l => l.employeeId === employeeId);
    }

    // Apply filters
    if (fromDate) {
      const start = new Date(fromDate);
      leaves = leaves.filter(l => new Date(l.startDate) >= start);
    }
    if (toDate) {
      const end = new Date(toDate);
      leaves = leaves.filter(l => new Date(l.endDate) <= end);
    }
    if (leaveType && leaveType !== '-- Select --' && leaveType !== 'all') {
      leaves = leaves.filter(l => l.leaveType === leaveType);
    }
    if (status && status !== '-- Select --' && status !== 'all') {
      leaves = leaves.filter(l => l.status === status);
    }
    if (employeeName && employeeName.trim() !== '') {
      const nameQuery = employeeName.toLowerCase();
      leaves = leaves.filter(l => 
        l.firstName.toLowerCase().includes(nameQuery) || 
        l.lastName.toLowerCase().includes(nameQuery)
      );
    }

    // Sort leaves by creation date descending
    leaves.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({ success: true, count: leaves.length, data: leaves });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * Apply/Assign a new leave request
 */
export async function createLeave(req, res) {
  const { leaveType, startDate, endDate, days, comments, status } = req.body;

  try {
    if (!leaveType || !startDate || !endDate || !days) {
      return res.status(400).json({ success: false, message: 'Type, Start Date, End Date, and duration are required.' });
    }

    let targetEmployeeId = req.body.employeeId;
    let isAssignedByManager = false;

    // Determine target employee
    if (req.user.role === 'Employee') {
      const emp = await dbHelper.findOne('Employee', { userId: req.user.id });
      if (!emp) {
        return res.status(404).json({ success: false, message: 'Employee profile not found.' });
      }
      targetEmployeeId = emp._id;
    } else {
      isAssignedByManager = true;
      if (!targetEmployeeId) {
        return res.status(400).json({ success: false, message: 'Employee must be specified when assigned by manager.' });
      }
    }

    const employee = await dbHelper.findById('Employee', targetEmployeeId);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Target Employee not found.' });
    }

    // If standard employee submits, it defaults to Pending Approval. HR/Admin can force Approved
    let finalStatus = 'Pending Approval';
    if (req.user.role !== 'Employee') {
      finalStatus = status || 'Approved';
    }

    // Create the leave record
    const newLeave = await dbHelper.create('Leave', {
      employeeId: employee._id,
      firstName: employee.firstName,
      lastName: employee.lastName,
      leaveType,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
      days: Number(days),
      status: finalStatus,
      comments: comments || ''
    });

    // Create system notification for employee
    if (employee.userId) {
      let title = 'Leave Request Submitted';
      let message = `Your request for ${days} days of ${leaveType} leave has been submitted and is pending approval.`;
      
      if (isAssignedByManager) {
        title = 'New Leave Assigned';
        message = `Manager has directly assigned you ${days} days of ${leaveType} leave from ${new Date(startDate).toLocaleDateString()} to ${new Date(endDate).toLocaleDateString()}.`;
      }

      await dbHelper.create('Notification', {
        userId: employee.userId,
        title,
        message,
        type: 'Leave',
        isRead: false
      });
    }

    return res.status(201).json({ success: true, message: 'Leave created successfully.', data: newLeave });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * Approve, Reject, or Cancel a leave request
 */
export async function updateLeaveStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body; // Approved, Rejected, Cancelled

  try {
    const leave = await dbHelper.findById('Leave', id);
    if (!leave) {
      return res.status(404).json({ success: false, message: 'Leave record not found.' });
    }

    // Validation checks
    if (req.user.role === 'Employee') {
      // Employees can only cancel their own pending leaves
      const emp = await dbHelper.findOne('Employee', { userId: req.user.id });
      if (!emp || leave.employeeId !== emp._id) {
        return res.status(403).json({ success: false, message: 'Unauthorized action.' });
      }
      if (status !== 'Cancelled') {
        return res.status(400).json({ success: false, message: 'Employees can only cancel their own leaves.' });
      }
      if (leave.status !== 'Pending Approval') {
        return res.status(400).json({ success: false, message: 'Only pending leaves can be cancelled.' });
      }
    } else {
      // HR/Admin can approve or reject
      if (!['Approved', 'Rejected', 'Cancelled'].includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid status update.' });
      }
    }

    const updatedLeave = await dbHelper.findByIdAndUpdate('Leave', id, { status }, { new: true });

    // Notify employee about decision
    const employee = await dbHelper.findById('Employee', leave.employeeId);
    if (employee && employee.userId) {
      let title = `Leave Request ${status}`;
      let message = `Your request for ${leave.days} days of ${leave.leaveType} leave has been ${status.toLowerCase()} by HR.`;

      if (status === 'Cancelled') {
        title = 'Leave Request Cancelled';
        message = `Your request for ${leave.days} days of ${leave.leaveType} leave has been successfully cancelled.`;
      }

      await dbHelper.create('Notification', {
        userId: employee.userId,
        title,
        message,
        type: 'Leave',
        isRead: false
      });
    }

    return res.status(200).json({ success: true, message: `Leave status updated to '${status}'.`, data: updatedLeave });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

/**
 * Fetch dynamic entitlements/balances for a specific employee
 */
export async function getLeaveEntitlements(req, res) {
  const { employeeId } = req.params;

  try {
    const employee = await dbHelper.findById('Employee', employeeId);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found.' });
    }

    // Default total allocations
    const allocations = {
      Annual: 20,
      Casual: 7,
      Sick: 12,
      Maternity: 30,
      Paternity: 14,
      LWP: 99
    };

    // Calculate approved leaves taken
    const leaves = await dbHelper.find('Leave', { employeeId, status: 'Approved' });
    
    const consumed = {
      Annual: 0,
      Casual: 0,
      Sick: 0,
      Maternity: 0,
      Paternity: 0,
      LWP: 0
    };

    leaves.forEach(l => {
      if (consumed[l.leaveType] !== undefined) {
        consumed[l.leaveType] += l.days;
      }
    });

    const entitlements = Object.keys(allocations).map(type => {
      const total = allocations[type];
      const used = consumed[type] || 0;
      const remaining = Math.max(0, total - used);
      return {
        leaveType: type,
        allocated: total,
        used,
        remaining
      };
    });

    return res.status(200).json({ success: true, entitlements });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

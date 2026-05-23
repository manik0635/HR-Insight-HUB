import dbHelper from '../config/dbHelper.js';

export async function getEmployees(req, res) {
  try {
    const { search, department, skill } = req.query;
    let employees = await dbHelper.find('Employee');

    // Filter by department
    if (department) {
      employees = employees.filter(emp => emp.departmentId === department);
    }

    // Filter by skill
    if (skill) {
      employees = employees.filter(emp => 
        emp.skills.some(s => s.skillName.toLowerCase() === skill.toLowerCase())
      );
    }

    // Filter by search string
    if (search) {
      const term = search.toLowerCase();
      employees = employees.filter(emp => 
        `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(term) ||
        emp.currentRole.toLowerCase().includes(term)
      );
    }

    return res.status(200).json({ success: true, count: employees.length, data: employees });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getEmployeeById(req, res) {
  try {
    const employee = await dbHelper.findById('Employee', req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee profile not found.' });
    }
    return res.status(200).json({ success: true, data: employee });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function createEmployee(req, res) {
  const { firstName, lastName, departmentId, currentRole, experienceYears, skills, education } = req.body;
  
  try {
    if (!firstName || !lastName || !departmentId || !currentRole) {
      return res.status(400).json({ success: false, message: 'Missing required profile fields.' });
    }

    const newEmp = await dbHelper.create('Employee', {
      firstName,
      lastName,
      departmentId,
      currentRole,
      experienceYears: Number(experienceYears) || 0,
      skills: skills || [],
      education: education || [],
      attendance: [],
      performanceScore: 3.0,
      roleReadinessScore: 0,
      attritionRisk: 10,
      promotionReady: false
    });

    return res.status(201).json({ success: true, message: 'Employee profile created successfully.', data: newEmp });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateEmployee(req, res) {
  try {
    const updated = await dbHelper.findByIdAndUpdate('Employee', req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Employee profile not found.' });
    }
    return res.status(200).json({ success: true, message: 'Employee profile updated.', data: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteEmployee(req, res) {
  try {
    const deleted = await dbHelper.findByIdAndDelete('Employee', req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Employee profile not found.' });
    }
    
    // Also disable user login if linked
    if (deleted.userId) {
      await dbHelper.findByIdAndUpdate('User', deleted.userId, { isActive: false });
    }

    return res.status(200).json({ success: true, message: 'Employee profile removed.', data: deleted });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

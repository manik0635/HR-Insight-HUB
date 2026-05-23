import dbHelper from '../config/dbHelper.js';

export async function getTrainings(req, res) {
  try {
    const trainings = await dbHelper.find('Training');
    return res.status(200).json({ success: true, count: trainings.length, data: trainings });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function assignTraining(req, res) {
  const { employeeId, trainingId } = req.body;

  try {
    const training = await dbHelper.findById('Training', trainingId);
    if (!training) {
      return res.status(404).json({ success: false, message: 'Training course not found.' });
    }

    const employee = await dbHelper.findById('Employee', employeeId);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee profile not found.' });
    }

    // Check if already assigned
    const alreadyAssigned = training.assignedEmployees.some(emp => emp.employeeId === employeeId);
    if (alreadyAssigned) {
      return res.status(400).json({ success: false, message: 'Training already assigned to this employee.' });
    }

    const updatedAssigned = [...training.assignedEmployees, {
      employeeId,
      progress: 0,
      completed: false
    }];

    const updated = await dbHelper.findByIdAndUpdate('Training', trainingId, {
      assignedEmployees: updatedAssigned
    }, { new: true });

    // Create notification for employee
    if (employee.userId) {
      await dbHelper.create('Notification', {
        userId: employee.userId,
        title: 'New Course Assigned',
        message: `HR has assigned you the '${training.title}' learning path to bridge skill gaps.`,
        type: 'Training',
        isRead: false
      });
    }

    return res.status(200).json({ success: true, message: 'Training assigned successfully.', data: updated });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateProgress(req, res) {
  const { trainingId, progress } = req.body;
  const employeeId = req.user.role === 'Employee' 
    ? (await dbHelper.findOne('Employee', { userId: req.user.id }))._id
    : req.body.employeeId;

  try {
    const training = await dbHelper.findById('Training', trainingId);
    if (!training) {
      return res.status(404).json({ success: false, message: 'Training course not found.' });
    }

    const assignedIdx = training.assignedEmployees.findIndex(emp => emp.employeeId === employeeId);
    if (assignedIdx === -1) {
      return res.status(400).json({ success: false, message: 'Employee is not assigned to this training.' });
    }

    const progressNum = Number(progress) || 0;
    const completed = progressNum >= 100;

    const updatedAssigned = [...training.assignedEmployees];
    updatedAssigned[assignedIdx] = {
      ...updatedAssigned[assignedIdx],
      progress: Math.min(100, progressNum),
      completed,
      completionDate: completed ? new Date().toISOString() : null
    };

    const updated = await dbHelper.findByIdAndUpdate('Training', trainingId, {
      assignedEmployees: updatedAssigned
    }, { new: true });

    // If completed, add the target skill directly to employee profile skills!
    if (completed) {
      const employee = await dbHelper.findById('Employee', employeeId);
      if (employee) {
        const currentSkills = [...employee.skills];
        training.skillsTargeted.forEach(targetSkill => {
          const hasSkill = currentSkills.some(s => s.skillName.toLowerCase() === targetSkill.toLowerCase());
          if (!hasSkill) {
            currentSkills.push({ skillName: targetSkill, level: 'Beginner' });
          } else {
            // Upgrade existing level
            const sIdx = currentSkills.findIndex(s => s.skillName.toLowerCase() === targetSkill.toLowerCase());
            if (currentSkills[sIdx].level === 'Beginner') currentSkills[sIdx].level = 'Intermediate';
            else if (currentSkills[sIdx].level === 'Intermediate') currentSkills[sIdx].level = 'Expert';
          }
        });

        await dbHelper.findByIdAndUpdate('Employee', employeeId, { skills: currentSkills });
        
        // Notify user about skill upgrade
        if (employee.userId) {
          await dbHelper.create('Notification', {
            userId: employee.userId,
            title: '🎉 Skill Acquired!',
            message: `Congratulations! Completing '${training.title}' has updated your skills directory.`,
            type: 'Training',
            isRead: false
          });
        }
      }
    }

    return res.status(200).json({ success: true, message: 'Progress updated.', data: updated });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

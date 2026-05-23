import dbHelper from '../config/dbHelper.js';

const LEVEL_WEIGHTS = {
  Beginner: 1,
  Intermediate: 2,
  Expert: 3
};

export async function getRoles(req, res) {
  try {
    const roles = await dbHelper.find('Role');
    return res.status(200).json({ success: true, count: roles.length, data: roles });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function createRole(req, res) {
  const { title, departmentId, description, requiredSkills, experienceRequired, responsibilities, salaryRange } = req.body;
  
  try {
    if (!title || !departmentId || !requiredSkills) {
      return res.status(400).json({ success: false, message: 'Title, department, and required skills are mandatory.' });
    }

    const newRole = await dbHelper.create('Role', {
      title,
      departmentId,
      description,
      requiredSkills,
      experienceRequired: Number(experienceRequired) || 0,
      responsibilities: responsibilities || [],
      salaryRange: salaryRange || { min: 50000, max: 80000 }
    });

    return res.status(201).json({ success: true, message: 'Job role created successfully.', data: newRole });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getRoleMatches(req, res) {
  const { id } = req.params; // Job Role ID

  try {
    const role = await dbHelper.findById('Role', id);
    if (!role) {
      return res.status(404).json({ success: false, message: 'Job Role not found.' });
    }

    const employees = await dbHelper.find('Employee');
    const matches = [];

    employees.forEach(emp => {
      const empSkillsMap = new Map();
      emp.skills.forEach(s => empSkillsMap.set(s.skillName.toLowerCase(), s.level));

      const requiredSkills = role.requiredSkills;
      let totalSkillMatchScore = 0;

      requiredSkills.forEach(reqSkill => {
        const skillNameLower = reqSkill.skillName.toLowerCase();
        const reqWeight = LEVEL_WEIGHTS[reqSkill.minimumLevel] || 1;

        if (empSkillsMap.has(skillNameLower)) {
          const empLevel = empSkillsMap.get(skillNameLower);
          const empWeight = LEVEL_WEIGHTS[empLevel] || 1;
          const individualMatch = Math.min(100, Math.round((empWeight / reqWeight) * 100));
          totalSkillMatchScore += individualMatch;
        }
      });

      // Compute general compatibility percentage
      const matchScore = requiredSkills.length > 0
        ? Math.round(totalSkillMatchScore / requiredSkills.length)
        : 0;

      // Adjust compatibility score based on experience match
      let experienceBonus = 0;
      if (emp.experienceYears >= role.experienceRequired) {
        experienceBonus = 5; // Extra points for matching/exceeding tenure
      }

      const finalScore = Math.min(100, matchScore + experienceBonus);

      matches.push({
        employeeId: emp._id,
        firstName: emp.firstName,
        lastName: emp.lastName,
        currentRole: emp.currentRole,
        experienceYears: emp.experienceYears,
        performanceScore: emp.performanceScore,
        compatibilityScore: finalScore
      });
    });

    // Rank in descending order of compatibility score
    matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);

    return res.status(200).json({
      success: true,
      role: {
        id: role._id,
        title: role.title,
        experienceRequired: role.experienceRequired
      },
      matches
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

import dbHelper from '../config/dbHelper.js';

// Skill level multipliers for precise mathematical matching
const LEVEL_WEIGHTS = {
  Beginner: 1,
  Intermediate: 2,
  Expert: 3
};

export async function analyzeGap(req, res) {
  const { employeeId, roleId } = req.body;

  try {
    if (!employeeId || !roleId) {
      return res.status(400).json({ success: false, message: 'Employee ID and Role ID are required.' });
    }

    const employee = await dbHelper.findById('Employee', employeeId);
    const role = await dbHelper.findById('Role', roleId);

    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee profile not found.' });
    }
    if (!role) {
      return res.status(404).json({ success: false, message: 'Job Role not found.' });
    }

    const empSkillsMap = new Map();
    employee.skills.forEach(s => {
      empSkillsMap.set(s.skillName.toLowerCase(), s.level);
    });

    const requiredSkills = role.requiredSkills;
    let matchScoreSum = 0;
    let maxScoreSum = requiredSkills.length * 3; // Assuming maximum weight 3 (Expert)
    const missingSkills = [];
    const possessedSkillsAnalysis = [];

    requiredSkills.forEach(reqSkill => {
      const skillNameLower = reqSkill.skillName.toLowerCase();
      const reqWeight = LEVEL_WEIGHTS[reqSkill.minimumLevel] || 1;
      
      if (empSkillsMap.has(skillNameLower)) {
        const empLevel = empSkillsMap.get(skillNameLower);
        const empWeight = LEVEL_WEIGHTS[empLevel] || 1;
        
        // Calculate match percentage for this specific skill
        const skillMatch = Math.min(100, Math.round((empWeight / reqWeight) * 100));
        matchScoreSum += Math.min(reqWeight, empWeight);

        possessedSkillsAnalysis.push({
          skillName: reqSkill.skillName,
          requiredLevel: reqSkill.minimumLevel,
          employeeLevel: empLevel,
          matchPercentage: skillMatch,
          status: empWeight >= reqWeight ? 'Met' : 'Under-skilled'
        });
      } else {
        // Entirely missing
        missingSkills.push(reqSkill.skillName);
        possessedSkillsAnalysis.push({
          skillName: reqSkill.skillName,
          requiredLevel: reqSkill.minimumLevel,
          employeeLevel: 'None',
          matchPercentage: 0,
          status: 'Missing'
        });
      }
    });

    // Calculate final normalized match percentage
    let finalMatchScore = 0;
    if (requiredSkills.length > 0) {
      // Direct average of matched parameters
      const totalPossessedPoints = possessedSkillsAnalysis.reduce((acc, curr) => acc + curr.matchPercentage, 0);
      finalMatchScore = Math.round(totalPossessedPoints / requiredSkills.length);
    }

    // Dynamic Learning Recommendations from L&D Trainings directory
    const trainings = await dbHelper.find('Training');
    const recommendedResources = [];

    missingSkills.forEach(missingSkill => {
      const relatedCourses = trainings.filter(t => 
        t.skillsTargeted.some(s => s.toLowerCase() === missingSkill.toLowerCase())
      );
      
      relatedCourses.forEach(course => {
        recommendedResources.push({
          skillName: missingSkill,
          courseId: course._id,
          courseTitle: course.title,
          description: course.description,
          duration: course.durationHours,
          link: course.resources[0]?.url || '#'
        });
      });
    });

    // Semantic AI Roadmap generation
    const roadmap = [];
    let milestoneCount = 1;

    // Milestone 1: Core foundational requirements
    if (missingSkills.length > 0) {
      roadmap.push({
        milestone: `Milestone ${milestoneCount++}: Close Foundational Missing Skills`,
        timeframe: '1 - 2 Months',
        actionItems: missingSkills.map(s => `Complete introductory course and labs on '${s}'`),
        outcome: 'Establish core syntax, methodologies, and framework architecture knowledge.'
      });
    }

    // Milestone 2: Up-leveling under-skilled requirements
    const underSkilled = possessedSkillsAnalysis.filter(s => s.status === 'Under-skilled');
    if (underSkilled.length > 0) {
      roadmap.push({
        milestone: `Milestone ${milestoneCount++}: Upgrade Competency Levels`,
        timeframe: '2 - 3 Months',
        actionItems: underSkilled.map(s => `Shadow senior team members or do practical exercises in '${s.skillName}' to reach '${s.requiredLevel}' proficiency`),
        outcome: 'Attain practical workspace competency matching enterprise expectations.'
      });
    }

    // Milestone 3: Real-world integration
    roadmap.push({
      milestone: `Milestone ${milestoneCount++}: Application & Practical Benchmarking`,
      timeframe: '4 - 6 Months',
      actionItems: [
        `Deliver 2 production tasks utilizing the newly acquired skills.`,
        `Complete a peer appraisal review with a senior specialist to benchmark competency.`
      ],
      outcome: `Achieve 100% role compatibility index for the '${role.title}' role.`
    });

    // Dynamically update the employee's role readiness score in database
    await dbHelper.findByIdAndUpdate('Employee', employeeId, {
      roleReadinessScore: finalMatchScore
    });

    return res.status(200).json({
      success: true,
      analysis: {
        employeeName: `${employee.firstName} ${employee.lastName}`,
        roleTitle: role.title,
        matchScore: finalMatchScore,
        skillsBreakdown: possessedSkillsAnalysis,
        missingSkills,
        recommendedResources,
        roadmap
      }
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

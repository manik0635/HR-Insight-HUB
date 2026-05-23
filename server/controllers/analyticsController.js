import dbHelper from '../config/dbHelper.js';

export async function getDashboardStats(req, res) {
  try {
    const employees = await dbHelper.find('Employee');
    const departments = await dbHelper.find('Department');
    const roles = await dbHelper.find('Role');
    const applications = await dbHelper.find('Application');
    const trainings = await dbHelper.find('Training');

    const totalEmployees = employees.length;
    const totalDepartments = departments.length;
    const totalOpenings = roles.length;
    const totalApplicants = applications.length;

    // Calculate Dynamic Skill Gap Statistics
    let highlyCompatible = 0; // Score >= 80
    let moderatelyCompatible = 0; // Score 50-79
    let lowCompatibility = 0; // Score < 50
    let totalScore = 0;

    employees.forEach(emp => {
      const score = emp.roleReadinessScore || 0;
      totalScore += score;
      if (score >= 80) highlyCompatible++;
      else if (score >= 50) moderatelyCompatible++;
      else lowCompatibility++;
    });

    const averageReadiness = totalEmployees > 0
      ? Math.round(totalScore / totalEmployees)
      : 0;

    // Predictive Attrition Analysis (AI powered)
    let highAttritionCount = 0;
    employees.forEach(emp => {
      // Calculate dynamic risk factors
      let risk = 10; // Base risk
      if (emp.performanceScore >= 4.5) risk += 15; // High performers have poaching risk
      if (emp.experienceYears <= 2) risk += 10; // Early career turnover is higher
      if (emp.roleReadinessScore >= 85) risk += 10; // High readiness developers look for growth
      
      // Save risk dynamically
      emp.attritionRisk = Math.min(95, risk);
      if (emp.attritionRisk >= 40) highAttritionCount++;
    });

    // Promotion readiness list
    const promotionReady = employees.filter(emp => 
      emp.performanceScore >= 4.0 && emp.roleReadinessScore >= 80
    ).map(emp => ({
      id: emp._id,
      name: `${emp.firstName} ${emp.lastName}`,
      role: emp.currentRole,
      score: emp.performanceScore,
      readiness: emp.roleReadinessScore
    }));

    // Dynamic Chart Data 1: Skill categories distribution
    const skillCategories = { Technical: 0, Soft: 0, Management: 0 };
    const skillDirectory = await dbHelper.find('Skill') || [];
    const skillCatMap = new Map();
    skillDirectory.forEach(s => skillCatMap.set(s.name.toLowerCase(), s.category));

    employees.forEach(emp => {
      emp.skills.forEach(s => {
        const cat = skillCatMap.get(s.skillName.toLowerCase()) || 'Technical';
        skillCategories[cat]++;
      });
    });

    const skillDistributionChart = Object.keys(skillCategories).map(key => ({
      name: key,
      value: skillCategories[key]
    }));

    // Dynamic Chart Data 2: Department performance averages
    const deptPerformance = {};
    const deptNames = {};
    departments.forEach(d => {
      deptPerformance[d._id] = { totalScore: 0, count: 0 };
      deptNames[d._id] = d.name;
    });

    employees.forEach(emp => {
      if (deptPerformance[emp.departmentId]) {
        deptPerformance[emp.departmentId].totalScore += emp.performanceScore;
        deptPerformance[emp.departmentId].count++;
      }
    });

    const departmentChart = Object.keys(deptPerformance).map(key => ({
      name: deptNames[key] || key,
      avgScore: deptPerformance[key].count > 0
        ? parseFloat((deptPerformance[key].totalScore / deptPerformance[key].count).toFixed(2))
        : 0
    }));

    // Training Portal Insights
    const upcomingTrainings = trainings.map(t => ({
      id: t._id,
      title: t.title,
      duration: t.durationHours,
      assignedCount: t.assignedEmployees.length
    }));

    return res.status(200).json({
      success: true,
      stats: {
        totalEmployees,
        totalDepartments,
        totalOpenings,
        totalApplicants,
        averageReadiness,
        highAttritionCount,
        attritionPercentage: totalEmployees > 0 ? Math.round((highAttritionCount / totalEmployees) * 100) : 0,
        skillGapOverview: {
          high: highlyCompatible,
          moderate: moderatelyCompatible,
          low: lowCompatibility
        }
      },
      charts: {
        skillDistribution: skillDistributionChart,
        departmentPerformance: departmentChart
      },
      pipelines: {
        promotionReady,
        upcomingTrainings
      }
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

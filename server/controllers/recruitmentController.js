import dbHelper from '../config/dbHelper.js';

// Pre-defined vocabulary for semantic keyword matching
const KNOWN_SKILLS = [
  'React', 'Node.js', 'MongoDB', 'Express.js', 'HTML', 'CSS', 
  'Tailwind CSS', 'Python', 'Git & GitHub', 'Scrum & Agile', 
  'Communication', 'Leadership'
];

export async function getApplications(req, res) {
  try {
    const apps = await dbHelper.find('Application');
    return res.status(200).json({ success: true, count: apps.length, data: apps });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function parseResume(req, res) {
  const { resumeText, roleId, candidateName, candidateEmail } = req.body;

  try {
    if (!resumeText || !roleId || !candidateName || !candidateEmail) {
      return res.status(400).json({ success: false, message: 'Resume text, candidate info, and target Role ID are required.' });
    }

    const role = await dbHelper.findById('Role', roleId);
    if (!role) {
      return res.status(404).json({ success: false, message: 'Target Job Role not found.' });
    }

    // AI Semantic Parsing (matching against known skills database)
    const detectedSkills = [];
    const lowerText = resumeText.toLowerCase();

    KNOWN_SKILLS.forEach(skill => {
      if (lowerText.includes(skill.toLowerCase())) {
        detectedSkills.push(skill);
      }
    });

    // Detect experience indicators (e.g. "3 years", "5+ years", "1.5 years")
    let detectedExperience = 1; // Default
    const expRegexes = [
      /(\d+(\.\d+)?)\s*years/g,
      /(\d+(\.\d+)?)\s*yr/g,
      /(\d+(\.\d+)?)\+\s*years/g
    ];

    for (let regex of expRegexes) {
      const match = regex.exec(lowerText);
      if (match) {
        detectedExperience = parseFloat(match[1]);
        break;
      }
    }

    // Match Score Math (Comparing detected skills with required role skills)
    const requiredSkills = role.requiredSkills;
    let matchCount = 0;

    requiredSkills.forEach(req => {
      if (detectedSkills.some(s => s.toLowerCase() === req.skillName.toLowerCase())) {
        matchCount++;
      }
    });

    const matchPercent = requiredSkills.length > 0
      ? Math.round((matchCount / requiredSkills.length) * 100)
      : 0;

    // Apply experience adjustment
    let finalMatchScore = matchPercent;
    if (detectedExperience >= role.experienceRequired) {
      finalMatchScore = Math.min(100, finalMatchScore + 5);
    } else {
      finalMatchScore = Math.max(0, finalMatchScore - 10); // Deduct for lower experience
    }

    // Save as Application
    const newApp = await dbHelper.create('Application', {
      roleId,
      candidateName,
      candidateEmail,
      skills: detectedSkills,
      experienceYears: detectedExperience,
      resumeText,
      matchScore: finalMatchScore,
      status: finalMatchScore >= 70 ? 'Shortlisted' : 'Applied'
    });

    // Create notification if shortlisted
    if (newApp.status === 'Shortlisted') {
      await dbHelper.create('Notification', {
        userId: 'usr_hr_001', // Notify HR Manager
        title: 'High-Match Candidate Shortlisted',
        message: `Candidate ${candidateName} matches ${finalMatchScore}% of requirements for '${role.title}'. Resume parsed successfully.`,
        type: 'Recruitment',
        isRead: false
      });
    }

    return res.status(201).json({
      success: true,
      message: 'Resume parsed and application created successfully.',
      data: newApp
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateApplicationStatus(req, res) {
  const { id } = req.params;
  const { status, interviewDate } = req.body;

  try {
    const updated = await dbHelper.findByIdAndUpdate('Application', id, {
      status,
      interviewDate
    }, { new: true });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    return res.status(200).json({ success: true, message: 'Application status updated.', data: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

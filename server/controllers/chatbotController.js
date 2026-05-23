import dbHelper from '../config/dbHelper.js';

export async function chatAssistant(req, res) {
  const { message } = req.body;
  const userId = req.user.id;

  try {
    if (!message) {
      return res.status(400).json({ success: false, message: 'Message payload is required.' });
    }

    const employee = await dbHelper.findOne('Employee', { userId });
    const empName = employee ? employee.firstName : 'there';
    
    const term = message.toLowerCase();
    let reply = '';

    // Semantic Intent Classifier
    if (term.includes('skill') || term.includes('gap') || term.includes('missing')) {
      if (employee) {
        const readiness = employee.roleReadinessScore || 0;
        const missing = employee.skills.length < 5 
          ? 'Node.js, MongoDB, Express.js' 
          : 'None';
        reply = `Hello ${empName}! Your role readiness index is currently at **${readiness}%**. For advanced development targets, you should focus on adding: **${missing}**. You can view your dynamic radar chart under the 'Gap Analysis' module.`;
      } else {
        reply = "Hello! To check skill gaps, please select any active employee profile from the directory. The AI engine will compare employee skills with required job dimensions in real-time.";
      }
    } 
    else if (term.includes('course') || term.includes('training') || term.includes('learning')) {
      reply = `I recommend starting the **'Full-Stack Node.js & Express.js Developer Track'** (24 hours). It will instantly add **Node.js, Express.js, and MongoDB** competencies to your profile. HR can auto-assign this training path from the L&D Portal.`;
    } 
    else if (term.includes('promotion') || term.includes('ready') || term.includes('career')) {
      if (employee) {
        const perf = employee.performanceScore || 3.0;
        const isReady = perf >= 4.0;
        reply = `Your latest Q1 performance index is **${perf} / 5.0**. ${
          isReady 
            ? "Outstanding! You are in the **Promotion Readiness pipeline**! Maintain this benchmark and acquire 1 additional advanced technical certificate to trigger transition workflows."
            : "To enter the promotion pipeline, aim to raise your performance score to **4.0** and participate in agile upskilling courses."
        }`;
      } else {
        reply = "You can view employee promotion pipelines under the Predictive Analytics panels in the main dashboard.";
      }
    } 
    else if (term.includes('salary') || term.includes('compensation') || term.includes('formula')) {
      reply = "At Innova Solutions, base salaries are computed using our public **Open Compensation Formula**: \n\n$$\\text{Base Salary} = \\text{Grade Base} \\times (1 + \\text{Tenure Multiplier}) \\times (1 + \\text{Competency Index})$$\n\nThis ensures 100% pay transparency and rewards active upskilling!";
    }
    else if (term.includes('help') || term.includes('navigate') || term.includes('faq')) {
      reply = "Sure! Here is a quick navigation cheat-sheet: \n\n• **Dashboard:** Global enterprise stats & Recharts analytics.\n• **Employees:** Detailed profile management & attendance.\n• **Gap Analysis:** Custom radar gap charts & roadmap milestones.\n• **Role Analysis:** Employee suitability matching & recruiter ranking.\n• **Training Portal:** Learning paths & skill-acquisition systems.";
    }
    else {
      // Default conversational response
      reply = `Hi ${empName}! I am your AI HR Assistant. I can help explain salary structures, suggest targeted training courses, check your skill gap progress, or give you navigation shortcuts. How can I help you today?`;
    }

    return res.status(200).json({ success: true, reply });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

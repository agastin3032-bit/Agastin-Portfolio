const fs = require('fs');
const path = require('path');

// Generates a valid standard PDF file for Agastin A's Resume
function generatePDF() {
  const textLines = [
    "AGASTIN A",
    "Computer Science Engineer | Software Developer",
    "Email: agastinniet006@gmail.com | Phone: +91 7845590157",
    "LinkedIn: https://www.linkedin.com/in/agastin-a-13285b326",
    "LeetCode: https://leetcode.com/u/Agastin2006/",
    "",
    "CAREER OBJECTIVE",
    "Computer Science and Engineering student with a strong foundation in software development, programming, problem-solving,",
    "and analytical thinking. Seeking entry-level opportunities to apply programming knowledge and grow.",
    "",
    "EDUCATION",
    "• B.E. Computer Science and Engineering - Nehru Institute of Engineering and Technology (Anna University)",
    "  Graduation: 2027 | CGPA: 8.3 / 10 (Upto 6th Sem)",
    "• Higher Secondary (12th) - Shanthi Rani Matric Higher Secondary School (2023) | 83%",
    "• Secondary (10th) - Shanthi Rani Matric Higher Secondary School (2021) | All Pass",
    "",
    "SKILLS",
    "• Programming Languages: Java, Python, C, MySQL",
    "• Web Technologies: HTML5, CSS3, JavaScript",
    "• Development Tools: VS Code, Dev C++, LeetCode, GitHub, Google Colab",
    "",
    "PROJECTS",
    "• FITNESS MANAGEMENT PORTAL (Featured)",
    "  A web-based fitness platform with custom workout plans, diet suggestions, daily progress tracking, and goal monitoring.",
    "• CAMUSCARE - INTELLIGENT GRIEVANCE REDRESSAL SYSTEM",
    "  AI-powered grievance platform with automatic complaint classification, urgency identification, and Staff->HOD->Admin escalation.",
    "• TELEHEALTH MEDIBOOTHS",
    "  Telehealth kiosk concept featuring virtual consultations, BP monitoring, pulse oximeter, digital thermometer, e-prescriptions.",
    "",
    "INTERNSHIPS",
    "• CODEALPHA - Blockchain Technology Intern (10/10/2025 - 10/11/2025)",
    "  Practical Python tasks, coding, debugging, and decentralized logic exploration.",
    "• OCTANET SERVICES PVT LTD - Python Development Intern (01/07/2024 - 01/08/2024)",
    "  Hands-on Python development, code optimization, debugging, and software engineering practices.",
    "",
    "CERTIFICATIONS & WORKSHOPS",
    "• NPTEL: Intro to IoT, Cloud Computing, Java Programming, Database Management System",
    "• Spoken Tutorial IIT Bombay: PHP and MySQL Training",
    "• NASSCOM: Gen AI 101 | Coursera: 5+ Professional Courses",
    "• Workshop: Data Analyst Using Power BI (March 2026)",
    "• Workshop: Internet of Things (July 2024)"
  ];

  // Helper to build PDF text object
  const pdfTextStream = textLines.map((line, idx) => {
    let fontName = "F1";
    let fontSize = 10;
    let yPos = 760 - (idx * 15);
    
    if (idx === 0) { fontSize = 18; yPos = 770; }
    else if (idx === 1) { fontSize = 12; }
    else if (["CAREER OBJECTIVE", "EDUCATION", "SKILLS", "PROJECTS", "INTERNSHIPS", "CERTIFICATIONS & WORKSHOPS"].includes(line)) {
      fontSize = 12;
    }
    
    // Escape parens
    const escaped = line.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    return `BT /${fontName} ${fontSize} Tf 40 ${yPos} Td (${escaped}) Tj ET`;
  }).join("\n");

  const streamContent = pdfTextStream;
  const streamLength = Buffer.byteLength(streamContent);

  const pdfContent = `%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj

2 0 obj
<<
  /Type /Pages
  /Kids [3 0 R]
  /Count 1
>>
endobj

3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /Resources <<
    /Font <<
      /F1 <<
        /Type /Font
        /Subtype /Type1
        /BaseFont /Helvetica
      >>
    >>
  >>
  /MediaBox [0 0 612 792]
  /Contents 4 0 R
>>
endobj

4 0 obj
<<
  /Length ${streamLength}
>>
stream
${streamContent}
endstream
endobj

xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000280 00000 n 
trailer
<<
  /Size 5
  /Root 1 0 R
>>
startxref
${340 + streamLength}
%%EOF`;

  const publicDir = path.join(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  fs.writeFileSync(path.join(publicDir, 'Agastin_A_Resume.pdf'), pdfContent);
  console.log("PDF created successfully at public/Agastin_A_Resume.pdf");
}

generatePDF();

export const portfolioData = {
  personal: {
    name: "AGASTIN A",
    title: "Computer Science Engineer | Software Developer",
    shortBio:
      "A Computer Science graduate passionate about building efficient software solutions, solving real-world problems, and continuously learning modern technologies.",
    aboutText:
      "I am a Computer Science and Engineering student at Nehru Institute of Engineering and Technology (affiliated with Anna University, Chennai) with a strong passion for software development, problem-solving, and analytical thinking. I am seeking entry-level opportunities where I can apply my programming knowledge, contribute to impactful software solutions, learn modern technologies, and grow within a collaborative engineering environment.",
    degree: "B.E. Computer Science and Engineering",
    university: "Anna University, Chennai",
    institution: "Nehru Institute of Engineering and Technology (Autonomous)",
    cgpa: "8.3 / 10 (Upto 6th Semester)",
    graduation: "2027",
    email: "agastinniet006@gmail.com",
    phone: "+91 7845590157",
    location: "Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/agastin-a-13285b326",
    leetcode: "https://leetcode.com/u/Agastin2006/",
    github: null, // Left null as per resume truth rule (no fake GitHub link)
    resumeUrl: "/Agastin_A_Resume.pdf"
  },

  skills: [
    {
      category: "Programming Languages",
      description: "Core logic and backend development languages",
      items: [
        { name: "Java", icon: "Code2", level: "Advanced Core", tag: "Backend / OOP" },
        { name: "Python", icon: "Terminal", level: "Advanced", tag: "Scripting / AI" },
        { name: "C", icon: "Cpu", level: "Intermediate", tag: "Systems" },
        { name: "MySQL", icon: "Database", level: "Intermediate", tag: "Relational DB" }
      ]
    },
    {
      category: "Web Technologies",
      description: "Modern frontend web structure and interactivity",
      items: [
        { name: "HTML5", icon: "Layout", level: "Proficient", tag: "Structure" },
        { name: "CSS3", icon: "Palette", level: "Proficient", tag: "Styling & Flexbox" },
        { name: "JavaScript", icon: "FileCode", level: "Proficient", tag: "ES6+ Logic" }
      ]
    },
    {
      category: "Tools & Platforms",
      description: "Development environments and collaboration platforms",
      items: [
        { name: "VS Code", icon: "Laptop", level: "Primary IDE", tag: "Development" },
        { name: "Dev C++", icon: "Monitor", level: "IDE", tag: "C/C++ Dev" },
        { name: "LeetCode", icon: "Code", level: "Problem Solving", tag: "Algorithms" },
        { name: "GitHub", icon: "GitBranch", level: "Version Control", tag: "Code Management" },
        { name: "Google Colab", icon: "Cloud", level: "Cloud Environment", tag: "Python/Jupyter" }
      ]
    }
  ],

  projects: [
    {
      id: "fitness-portal",
      title: "FITNESS MANAGEMENT PORTAL",
      category: "Web Application",
      featured: true,
      tagline: "Personalized Workout, Diet & Health Journey Management System",
      shortDescription:
        "A web-based fitness platform designed to help users manage, track, and optimize their daily health and fitness routines.",
      problem:
        "Fitness enthusiasts often struggle with disjointed workout schedules, lack of personalized nutrition advice, and irregular progress monitoring across multiple fragmented apps.",
      solution:
        "Engineered a centralized web platform combining custom workout regimen generation, daily diet planning, interactive progress logging, and goal tracking into a single seamless interface.",
      features: [
        "Tailored workout plans structured around individual user fitness targets",
        "Nutritional guidance and customized diet suggestions",
        "Visual fitness progress tracking with daily activity monitoring",
        "Personalized fitness recommendations based on routine history",
        "Daily streak tracking and health metrics logging",
        "Goal setting for weight, endurance, and strength targets"
      ],
      techStack: ["HTML5", "CSS3", "JavaScript", "Python", "MySQL"],
      badge: "Featured Project"
    },
    {
      id: "camuscare",
      title: "CAMUSCARE — INTELLIGENT GRIEVANCE REDRESSAL SYSTEM",
      category: "AI & Campus Platform",
      featured: false,
      tagline: "AI-Powered Escalation & Complaint Tracking Platform",
      shortDescription:
        "An AI-powered grievance management platform designed to streamline student complaint submissions, urgency categorization, and automated routing.",
      problem:
        "Traditional campus complaint channels suffer from slow resolution times, lack of transparency, manual routing errors, and non-traceable escalation pathways.",
      solution:
        "Built an intelligent multi-tiered redressal system that uses automated classification algorithms to categorize complaints, assess urgency, and route them along a Staff → HOD → Admin hierarchy.",
      features: [
        "Automatic complaint classification based on urgency and department",
        "Smart urgency identification for priority ticket handling",
        "Automated multi-level escalation workflow (Staff → HOD → Admin)",
        "Role-based access control (Student, Staff, HOD, Administrator)",
        "Real-time ticket status tracking and resolution timestamps",
        "Analytics dashboard for administrative monitoring and bottlenecks",
        "Enhanced transparency and institutional accountability"
      ],
      techStack: ["Python", "JavaScript", "HTML/CSS", "MySQL", "AI/ML Logic"],
      badge: "AI System"
    },
    {
      id: "telehealth-medibooths",
      title: "TELEHEALTH MEDIBOOTHS",
      category: "Healthcare Technology",
      featured: false,
      tagline: "Accessible Health Monitoring & Virtual Consultation Kiosks",
      shortDescription:
        "A telehealth kiosk system concept designed to deliver accessible medical diagnostic care and virtual doctor consultations to urban and rural areas.",
      problem:
        "Rural communities and remote urban areas often lack immediate access to primary healthcare clinics, leading to delayed medical consultations and diagnosis.",
      solution:
        "Conceptualized an integrated telehealth booth architecture that connects point-of-care vital sensors with virtual physician consultation networks and secure digital health records.",
      features: [
        "Virtual doctor video & tele-consultation interface",
        "Blood pressure monitoring integration",
        "Pulse oximeter & digital thermometer sensor telemetry",
        "Digital E-prescription generation and download",
        "Integration workflow for doorstep medicine delivery",
        "Aadhaar-based patient authentication for secure identity verification",
        "Centralized patient health record access and digital history"
      ],
      techStack: ["Python", "IoT Architecture", "JavaScript", "MySQL", "HTML/CSS"],
      badge: "IoT Healthcare"
    }
  ],

  experience: [
    {
      company: "CODEALPHA",
      role: "Blockchain Technology Intern",
      period: "10/10/2025 – 10/11/2025",
      type: "Internship",
      description:
        "Learned Python programming through practical tasks and improved coding, debugging, and problem-solving skills while developing simple real-world applications.",
      keyLearnings: [
        "Developed Python scripts for practical algorithmic and logic tasks",
        "Enhanced software debugging techniques and code optimization",
        "Gained foundational exposure to decentralized technology concepts and logic"
      ]
    },
    {
      company: "OCTANET SERVICES PVT LTD",
      role: "Python Development Intern",
      period: "01/07/2024 – 01/08/2024",
      type: "Internship",
      description:
        "Gained hands-on Python development experience through project-based tasks and improved programming, debugging, code optimization, and software development practices.",
      keyLearnings: [
        "Implemented backend Python tasks adhering to clean code standards",
        "Strengthened problem-solving capabilities through real-world programming assignments",
        "Practiced code refactoring, testing, and error handling methods"
      ]
    }
  ],

  education: [
    {
      degree: "B.E. COMPUTER SCIENCE AND ENGINEERING",
      institution: "Nehru Institute of Engineering and Technology (Autonomous)",
      university: "Anna University, Chennai",
      period: "2023 – 2027",
      score: "CGPA: 8.3 / 10",
      subScore: "Upto 6th Semester",
      current: true,
      description:
        "Pursuing core Computer Science curriculum focusing on Data Structures, Algorithms, Software Engineering, Object-Oriented Programming, and Web Technologies."
    },
    {
      degree: "HIGHER SECONDARY (12th Standard)",
      institution: "Shanthi Rani Matric Higher Secondary School",
      university: "State Board",
      period: "2023",
      score: "83%",
      current: false,
      description: "Completed Higher Secondary education with a strong emphasis on Mathematics and Science subjects."
    },
    {
      degree: "SECONDARY (10th Standard)",
      institution: "Shanthi Rani Matric Higher Secondary School",
      university: "State Board",
      period: "2021",
      score: "All Pass",
      current: false,
      description: "Foundational secondary education with academic consistency."
    }
  ],

  certifications: [
    {
      title: "Introduction to Internet of Things",
      organization: "NPTEL",
      type: "Government / Academic",
      badge: "NPTEL Certified"
    },
    {
      title: "Cloud Computing",
      organization: "NPTEL",
      type: "Government / Academic",
      badge: "NPTEL Certified"
    },
    {
      title: "Programming in Java",
      organization: "NPTEL",
      type: "Government / Academic",
      badge: "NPTEL Certified"
    },
    {
      title: "Database Management System",
      organization: "NPTEL",
      type: "Government / Academic",
      badge: "NPTEL Certified"
    },
    {
      title: "PHP and MySQL Training",
      organization: "Spoken Tutorial Project at IIT Bombay",
      type: "Institutional Certification",
      badge: "IIT Bombay Spoken Tutorial"
    },
    {
      title: "Gen AI 101",
      organization: "NASSCOM",
      type: "Industry Certification",
      badge: "NASSCOM Certified"
    },
    {
      title: "5+ Professional Courses",
      organization: "Coursera",
      type: "Online Learning",
      badge: "Coursera Verified"
    }
  ],

  workshops: [
    {
      title: "Data Analyst Using Power BI",
      date: "March 2026",
      description:
        "Analyzed and visualized business data using Power BI to create interactive dashboards and deliver actionable insights for informed decision-making."
    },
    {
      title: "Internet of Things",
      date: "July 2024",
      description:
        "Learned IoT architecture, sensor integration, microcontrollers, and real-world device connectivity use cases."
    }
  ],

  leetcode: {
    username: "Agastin2006",
    profileUrl: "https://leetcode.com/u/Agastin2006/",
    tagline: "Practice. Solve. Improve.",
    focusAreas: ["Data Structures", "Algorithms", "Java & Python Logic", "Problem Solving"]
  }
};

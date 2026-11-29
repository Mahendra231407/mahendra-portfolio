export const profile = {
  name: "Mahendra Babu Meesala",
  headline: "Aspiring Software Engineer | Python Developer | Cyber Security Enthusiast",
  location: "Eluru, Andhra Pradesh, India",
  email: "meesalamahendra1@gmail.com",
  phone: "+91 8019231407",
  phoneHref: "+918019231407",
  linkedin: "https://linkedin.com/in/mahendra-babu-meesala-0b91112a8",
  github: "https://github.com/Mahendra231407",
  summary:
    "Computer Science and Engineering undergraduate with hands-on experience developing Python applications, ML-based security tools, and LLM-powered solutions. Experienced in Python programming, Flask, REST API integration, machine learning, and Linux environments. Interested in building reliable and scalable software solutions and solving real-world engineering problems.",
};

export const nav = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["achievements", "Achievements"],
  ["certifications", "Certifications"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export const skills = [
  { title: "Programming", items: ["Python", "Bash (Basic)"] },
  { title: "Frameworks & Libraries", items: ["Flask", "XGBoost", "scikit-learn"] },
  {
    title: "AI & API Integration",
    items: ["Generative AI", "Google Gemini API", "REST APIs", "Prompt Engineering"],
  },
  { title: "Web Technologies", items: ["HTML", "CSS"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Linux"] },
  { title: "Networking", items: ["TCP/IP", "DNS", "HTTP/HTTPS"] },
];

export const projects = [
  {
    title: "AI-Based Phishing-Aware Network Firewall",
    description:
      "An ML-based phishing detection system that classifies URLs using lexical and structural features and integrates threat intelligence with DNS query processing.",
    tech: ["Python", "XGBoost", "scikit-learn", "Flask", "VirusTotal API", "Linux"],
    points: [
      "Developed an ML-based phishing detection system using XGBoost to classify URLs based on lexical and structural features, achieving approximately 90–95% model accuracy.",
      "Integrated VirusTotal threat intelligence API with DNS query processing to identify and block malicious domains through DNS sinkholing (NXDOMAIN responses).",
      "Engineered the URL feature extraction and ML prediction pipeline, optimized model hyperparameters, and developed a Flask dashboard for monitoring detection results.",
    ],
    // Add real links here when available, e.g. github: "https://github.com/...", demo: "https://..."
    github: "",
    demo: "",
  },
  {
    title: "Document2Query – AI-Powered Document Q&A System",
    description:
      "A document-based question-answering application that extracts relevant information from uploaded documents to answer user queries.",
    tech: ["Python", "Google Gemini API", "Generative AI", "Text Processing"],
    points: [
      "Developed a document-based question-answering application that extracts relevant information from uploaded documents.",
      "Integrated Google Gemini API to generate context-aware responses based on document content.",
      "Implemented document text extraction, chunking, prompt engineering, and API request-response handling.",
    ],
    github: "",
    demo: "",
  },
];

export const internship = {
  role: "Google Cloud Generative AI Virtual Intern",
  org: "SmartBridge Educational Services Pvt. Ltd. (in collaboration with APSCHE)",
  duration: "June 2026 – August 2026",
  points: [
    "Completed a 120-hour virtual internship focused on Generative AI, prompt engineering, and Large Language Model applications.",
    "Worked with Google Cloud technologies, including Vertex AI and Gemini APIs, to develop and test generative AI prototypes.",
    "Gained practical experience in AI application development, API integration, and responsible AI practices through hands-on labs and a capstone project.",
  ],
};

export const achievements = [
  {
    label: "Hackathon Winner",
    title: "Crypto Crush (Cybersecurity)",
    description:
      "Developed a Python and Flask-based API call behavior analysis system to identify suspicious request patterns and potential security threats.",
    icon: "trophy",
  },
  {
    label: "Participant",
    title: "NASA International Space Apps Challenge",
    description:
      "Collaborated in a team to identify rugged and unmapped Earth terrains as cost-effective analog testing sites for planetary rovers.",
    icon: "rocket",
  },
];

export const certifications = [
  { title: "Python Essentials 1 & 2", issuer: "Coursera" },
  { title: "Cyber Threat Management", issuer: "Cisco" },
  { title: "AI Foundations Associate", issuer: "Oracle" },
];

export const education = [
  {
    degree: "B.Tech – Computer Science and Engineering",
    school: "Ramachandra College of Engineering, Eluru",
    detail: "CGPA: 7.99/10",
    when: "Expected Graduation: 2027",
  },
  {
    degree: "Intermediate (MPC)",
    school: "Sri Chaitanya Junior College, Eluru",
    detail: "Score: 805/1000",
    when: "",
  },
  {
    degree: "SSC",
    school: "Dr. KKR's Gowtham School, Eluru",
    detail: "Score: 599/600",
    when: "",
  },
];

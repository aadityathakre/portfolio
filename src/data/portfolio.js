import {
  FaPython, FaJava, FaGithub, FaDatabase,
  FaCode,
  FaTools,
  FaLaptop,
  FaLaptopCode,
  FaObjectGroup,
  FaServer,
  FaKey,
  FaChartBar,
  FaBug,
  FaUsers,
  FaProjectDiagram,
  FaCogs,
} from 'react-icons/fa'

import {
  SiMongodb, SiMysql, SiPostman, SiSnowflake,
  SiHtml5, SiCss3, SiJavascript, SiReact, SiNodedotjs, SiExpress,
  SiNumpy, SiPandas, SiJupyter, SiGit
} from 'react-icons/si'

import { HiOutlineBadgeCheck } from "react-icons/hi";

export const personalInfo = {
  name: 'Aditya Thakre',
  // title: 'Software Engineer II',
  // company: 'Trimble Inc',
  email: 'adityathakre976@gmail.com',
  phone: '+91-6263332934',
  linkedin: 'https://www.linkedin.com/in/aadityathakre',
  github: 'https://github.com/aadityathakre',
  location: 'Bhopal, MadhyaPradesh',
  summary:
    'Aspiring Software Developer with hands-on experience across the full software development lifecycle, building web applications using the MERN stack and Java-based technologies. Proficient in developing responsive interfaces, designing RESTful APIs, and managing relational and NoSQL databases, with a strong foundation in DSA, OOP, and core software engineering principles. Passionate about writing efficient, well-structured code as part of a high-impact engineering team.',
  subtitles: [
    'MERN Stack Developer',
    'Problem Solver',
    'Backend Developer',
    'Quality Assurance'
  ],
}

export const stats = [
  { label: 'Projects', value: '3+' },
  { label: 'Certifications', value: '12+' }
]

export const skillCategories = [
  {
    title: 'Programming Languages',
    icon: FaCode,
    skills: [
      { name: 'Java', icon: FaJava },
      { name: 'Python', icon: FaPython }, 
      { name: 'C++', icon: FaCode }
    ],
  },
  {
    title: 'Frontend',
    icon: FaLaptopCode,
    skills: [
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss3 },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'React.js', icon: SiReact },
    ],
  },
  {
    title: 'Backend',
    icon: FaServer,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'REST APIs', icon: FaServer },
      { name: 'JWT Authentication', icon: FaKey },
    ],
  },
  {
    title: 'Databases',
    icon: FaDatabase,
    skills: [
      { name: 'SQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb }
    ],
  },
  {
    title: 'Data & Analytics',
    icon: FaChartBar,
    skills: [
      { name: 'NumPy', icon: SiNumpy },
      { name: 'Pandas', icon: SiPandas },
      { name: 'Jupyter Notebook', icon: SiJupyter },
      { name: 'Exploratory Data Analysis', icon: FaChartBar }
    ],
  },
  {
    title: 'Core Concepts',
    icon: FaCogs,
    skills: [
      { name: 'DSA', icon: FaCode },
      { name: 'OOP', icon: FaObjectGroup },
      { name: 'DBMS', icon: FaDatabase },
      { name: 'OS', icon: FaLaptop },
      { name: 'API Integration', icon: FaServer },
      { name: 'API Design', icon: FaProjectDiagram },
      { name: 'Authentication & Authorization', icon: FaKey },
    ],
  },
  {
    title: 'Tools & Testing',
    icon: FaTools,
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: FaGithub },
      { name: 'API Testing & Debugging', icon: FaBug },
      { name: 'Postman', icon: SiPostman },
      { name: 'Code Reviews', icon: FaCode },
      { name: 'Agile/Scrum', icon: FaUsers },
    ],
  },
]

export const project = [
  {
    title: 'Eventflex — Event planning and staffing platform',
    tech: ['MongoDB', 'React', 'Node', 'Express','Razorpay', 'Cloudinary','Nodemailer', 'Multer', 'JWT', 'Bcrypt'],
    description:
      'A showcase web application to showcase handcrafted woolen products. Developed back-end REST APIs to perform CRUD operations and frontend to interact with these APIs.',
    url: 'https://github.com/aadityathakre/EventFlex_2025',
  },
  {
    title: 'InteractAI — AI-Powered Interview Preparation Platform',
    tech: ['MERN', 'Docker','Vapi', 'Piston','OpenAI GPT4' ,'Cloudinary'],
    description:
      'A comprehensive interview preparation platform featuring AI voice interviews, live code challenges, and AI-moderated group discussions.',
    url: 'https://github.com/aadityathakre/Interact_AI',
  },
  {
    title: 'PayPilot AI — AI Growth & Agentic Commerce',
    tech: ['PostGres', 'TypeScript', 'LLM', 'Node', 'Express'],
    description:
      'AI-powered agentic commerce platform that helps merchants drive growth through intelligent product discovery, personalized recommendations, upselling, and secure Razorpay-powered checkout with explainable, policy-controlled AI actions.',
    url: 'https://github.com/aadityathakre/paypilot-ai',
  },
]

export const certifications = [
  {
    title: 'Fundamentals of Object-Oriented Programming',
    issuer: 'IIT Roorkee',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs34/Course/NPTEL25CS34S64280043104307039.pdf',
    icon: FaObjectGroup,
  },
  {
    title: 'Programming in Java',
    issuer: 'IIT Kharagpur',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM1/Ecertificates/106/noc25-cs57/Course/NPTEL25CS57S124280078504307039.pdf',
    icon: HiOutlineBadgeCheck,
  },
  {
    title: 'Data Structures & Algorithms in Java',
    issuer: 'IIT Kharagpur',
    url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs148/Course/NPTEL25CS148S105320070110338102.pdf',
    icon: FaLaptopCode,
  },
  {
    title: 'Intrduction to Cyber Security',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/99adf80d-1c9b-45e0-ba49-de70486da992/public_url',
    icon: FaLaptop,
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/8997db89-5c1b-49de-9158-317a366b22c8/public_url',
    icon: SiSnowflake,
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/28497c7d-19b6-4b31-a9cc-b6f85a18c387/public_url',
    icon: FaObjectGroup,
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/3fcec2a9-3d76-4ed3-af16-02d65a945f9f/public_url',
    icon: SiSnowflake,
  },
  {
    title: 'Intrduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    url: 'https://drive.google.com/file/d/1YzPAYGQnIG2iyYEyBwqZrWp1vSlsJz8t/view?usp=drive_link',
    icon: FaLaptopCode,
  },
  {
    title: 'Python Essentials-I',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/f6020e32-59dc-45bb-a93a-c0351487ffc8/public_url',
    icon: FaPython,
  },
  {
    title: 'Python Essentials-II',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/24a4a0cf-714a-45aa-aa6d-6e9143916638/public_url',
    icon: FaPython,
  },
  {
    title: 'Apply AI: Analyse Customer Reviews',
    issuer: 'Cisco Networking Academy',
    url: 'https://www.credly.com/badges/85fc76db-cd08-412a-93d4-a485baa56e73/public_url',
    icon: SiSnowflake,
  },
  {
    title: 'The "SHIFT-LEFT" mentality: Why QA starts before code',
    issuer: 'POD.AI',
    url: 'https://drive.google.com/file/d/1WuK3g6FFq0-GQqGeqIFVPuKOo2DmY-8F/view?usp=drivesdk',
    icon: HiOutlineBadgeCheck,
  },
]

export const education = {
  degree: 'B.Tech in CSE',
  institution: 'Sagar Institute of Science Technology and Research',
  university: 'RGPV University',
  cgpa: '8.04',
  year: '2027',
}

export const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Projects', to: 'projects' },
  { name: 'Certifications', to: 'certifications' },
  { name: 'Contact', to: 'contact' },
]

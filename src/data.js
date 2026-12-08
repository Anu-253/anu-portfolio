// Edit this file to update the site.
// Set a project's `link` / `image` to show them.
export const profile = {
  availability: 'Available for Opportunities',
  resume: { file: 'resume.pdf', downloadName: 'Anagha_P_Kulkarni_Resume.pdf' }, // file lives in public/
  name: 'Anagha P Kulkarni',
  role: 'Computer Science undergraduate',
  roles: ['Computer Science undergraduate', 'Exploring software development', 'Exploring AI', 'Exploring data engineering'], // rotating text in the hero
  intro: 'Exploring software development, AI and data engineering. I enjoy turning ideas into practical applications and learning how things work under the hood.',
  about: "I'm a Computer Science and Engineering student who enjoys exploring how technology can solve real-world problems. My interests span software development, artificial intelligence and data engineering. Through hands-on projects and internships, I've explored everything from building full-stack applications and machine learning models to working with APIs, databases and data-driven systems. I'm always curious about what's happening behind the scenes — whether it's understanding how an algorithm works, designing a backend or turning raw data into something useful. I believe the best way to learn is to build, experiment, make mistakes and keep improving.",
  location: 'Bengaluru, India',
  github: 'Anu-253',
  links: {
    github: 'https://github.com/Anu-253',
    linkedin: 'https://www.linkedin.com/in/anagha-p-kulkarni-723498341/',
    email: 'anaghapk2005@gmail.com',
  },
}
export const experience = [{
  company: 'Commonwealth Bank of Australia', role: 'Software Developer Trainee', period: '2026 – Present',
  points: ['Contributing to data engineering initiatives involving data processing, backend workflows and database operations.', 'Exploring and applying software development concepts to build and support data-driven solutions.'],
}]
export const education = [{ college: 'ACS College of Engineering', degree: 'B.Tech – Computer Science & Engineering', university: 'Visvesvaraya Technological University (VTU)', period: '2023–2027', score: 'CGPA: 9.14' }]
export const skills = ['Java','Python','FastAPI','REST APIs','Node.js','Express.js','Postgres','MongoDB','Swagger UI','JavaScript','React.js','Next.js','Tailwind CSS','Docker','AWS','Git / GitHub','LangChain','AI']
export const projects = [
  { title: 'AI Fitness Assistant', tag: 'Computer Vision', tagline: 'Train smarter.', hook: 'Real-time pose tracking and workout feedback.', link: 'https://github.com/Anu-253/AI_fitness', image: '',
    description: 'A computer-vision-based fitness web application that tracks exercises through a webcam, counts repetitions and evaluates workout form using real-time pose estimation. Includes workout tracking, performance feedback and progress analytics.',
    stack: ['Python','OpenCV','React','FastAPI','PostgreSQL'] },
  { title: 'TalentBridge AI', tag: 'Full-stack Platform', tagline: 'Career intelligence.', hook: 'Two portals. One shared backend.', link: 'https://github.com/Anu-253/TalentBridge-AI', image: '',
    description: 'An intelligent career and recruitment platform connecting job seekers with recruiters.',
    features: ['Separate Candidate and Recruiter Portals', 'FastAPI REST Backend', 'MongoDB Database Integration', 'Designed for AI-powered resume analysis and job matching'],
    stack: ['Python','FastAPI','MongoDB','Swagger UI'] },
  { title: 'NutriX — IoT Based Smart System', tag: 'IoT', tagline: 'Connecting sensors to software.', hook: 'Real-world data through IoT', link: 'https://github.com/Anu-253/NUTRIX', image: '',
    description: 'An IoT-based project using ESP32 and environmental sensors to collect monitoring data. Combines sensor hardware with software components to explore data collection, connectivity and smart monitoring.',
    stack: ['Python','ESP32','Kotlin','IoT','FastAPI'] },
  { title: 'Uber Ride Data Pipeline', tag: 'ETL', tagline: 'Raw data to structured insights.', hook: 'Building a scalable ride data pipeline.', link: 'https://github.com/Anu-253/ride_sharing', image: '',
    description: 'An end-to-end data engineering project focused on processing ride-sharing data through an ETL workflow. The project explores data extraction, cleaning, transformation and validation using Python and PySpark, with PostgreSQL for structured data storage and HDFS for distributed storage.',
    stack: ['Python','PostgreSQL','HDFS','SQL','PySpark'] },
  { title: 'Rapido Ride Analytics', tag: 'Data Analysis', tagline: '100K+ rides. Meaningful insights.', hook: 'Turning ride data into business intelligence', link: 'https://github.com/Anu-253/Rapido-Ride-Analytics-Dashboard', image: '',
    description: 'An end-to-end business intelligence project analysing 100,000+ ride records to uncover customer demand, revenue patterns and operational trends. Used Python for data cleaning, SQL for KPI analysis and Power BI to build an interactive dashboard for business insights.',
    stack: ['Python','SQL','PowerBI','Pandas','Numpy','Excel'] },
]
export const certifications = [
  { year: '2025', title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', issuer: 'Microsoft | Online', detail: "Passed Microsoft's AI-900 certification examination with a score of 883, demonstrating foundational knowledge of artificial intelligence and its applications on Microsoft Azure." },
  { year: '2026', title: 'NPTEL — Internet of Things', issuer: 'NPTEL | Online', detail: 'Completed the NPTEL Internet of Things course and secured 82% in the certification examination, demonstrating a strong understanding of IoT concepts and applications.' },
]
export const milestones = [
  { year: '2026', title: 'Software Developer Trainee — CBA Apprenticeship', place: 'Remote', detail: 'Selected for a software development apprenticeship, gaining practical exposure to collaborative development and technical project work.' },
  { year: '2026', title: 'NPTEL — Internet of Things', place: 'NPTEL | Online', detail: 'Completed the course and secured 82% in the certification examination.' },
  { year: '2025', title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)', place: 'Microsoft | Online', detail: 'Passed the AI-900 examination with a score of 883.' },
  { year: '2023 – 2027', title: 'Academic Excellence', place: 'ACS College of Engineering | VTU, Bengaluru', detail: "Maintaining a CGPA of 9.14 while pursuing a Bachelor's degree in Computer Science and Engineering." },
]

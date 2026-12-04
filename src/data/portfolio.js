// ============================================================
//  YOUR CONTENT. Every section reads from this file.
// ============================================================
import {
  FiUser, FiZap, FiMessageCircle, FiTrendingUp,
  FiAward, FiUsers,
} from 'react-icons/fi';

export const profile = {
  name: 'Shalbin Thomas',
  roles: ['MCA Student', 'Software Developer', 'Web & ML Developer'],
  intro: 'MCA student building full-stack web applications with Django, Flask, PHP and Laravel, plus machine learning models with scikit-learn.',
  seeking: 'Entry-level software developer roles, internships and placements.',
  email: 'shalbinthomas636@gmail.com',
  phone: '+91 6238822011',
  linkedin: 'https://linkedin.com/in/shalbin-thomas-b0a928307',
  github: 'https://github.com/shalbinthomas636',
  cvUrl: '/cv/Shalbin-Thomas-CV.pdf',
};

export const about = {
  paragraphs: [
    'I am an MCA student with hands-on experience building web applications using Django, Flask, PHP and MySQL. I enjoy turning ideas into working products, from database design and role-based access control to data cleaning and machine learning models.',
    'I am looking for an entry-level software development role where I can keep learning, contribute to real products and grow as a developer.',
  ],
  facts: [
    ['Location', 'Thodupuzha, Kerala'],
    ['Availability', 'Entry-level software roles'],
    ['Education', 'MCA (expected 2027)'],
    ['Main focus', 'Full-stack web and ML apps'],
    ['Languages', 'Malayalam, English, Hindi'],
  ],
};

// Grouped exactly as listed on the resume. No self-rated levels.
export const skillGroups = [
  { title: 'Programming Languages', icon: 'code', items: ['Python', 'Java', 'C', 'C++', 'PHP', 'JavaScript'] },
  { title: 'Frameworks & Libraries', icon: 'layers', items: ['Django', 'Flask', 'Laravel', 'Bootstrap', 'scikit-learn', 'Pandas', 'NumPy'] },
  { title: 'Machine Learning', icon: 'cpu', items: ['Regression Models', 'Data Cleaning', 'Train-Test Split', 'Model Evaluation (R², MAE, RMSE)'] },
  { title: 'Web Technologies', icon: 'globe', items: ['HTML5', 'CSS3', 'Responsive Design'] },
  { title: 'Databases', icon: 'database', items: ['MySQL', 'SQL', 'Database Design', 'Normalization'] },
  { title: 'Concepts', icon: 'box', items: ['Object-Oriented Programming', 'Role-Based Access Control', 'CRUD Operations'] },
  { title: 'Tools & Platforms', icon: 'tool', items: ['Git', 'GitHub', 'Linux', 'VS Code', 'WAMP Server', 'Netlify'] },
  { title: 'Soft Skills', icon: 'users', items: ['Teamwork', 'Leadership', 'Clear Communication'] },
];

export const projects = [
  {
    title: 'MedReminder',
    desc: 'Health app with medication reminders, an AI health chatbot and online doctor booking.',
    href: 'https://github.com/shalbinthomas636/MedReminder',
    img: '/images/project-1.jpg',
    alt: 'Screenshot of the MedReminder health management app',
  },
  {
    title: 'Used Car Price Prediction',
    desc: 'ML model comparing four regression models, deployed through a Flask web form.',
    href: 'https://github.com/shalbinthomas636/ML-Project',
    img: '/images/project-2.jpg',
    alt: 'Screenshot of the used car price prediction web form',
  },
  {
    title: 'UNFOLD',
    desc: 'Project repository from my GitHub portfolio.',
    href: 'https://github.com/shalbinthomas636/UNFOLD',
    img: '/images/project-3.jpg',
    alt: 'Screenshot of the UNFOLD project',
  },
  {
    title: 'MedMobile',
    desc: 'Ambulance booking system with separate Admin, User and Driver dashboards.',
    href: 'https://github.com/shalbinthomas636',
    img: '/images/project-4.jpg',
    alt: 'Screenshot of the MedMobile ambulance booking system',
  },
  {
    title: 'DriveMate',
    desc: 'Online car rental marketplace with self-drive and with-driver booking modes.',
    href: 'https://github.com/shalbinthomas636',
    img: '/images/project-5.jpg',
    alt: 'Screenshot of the DriveMate car rental platform',
  },
  {
    title: 'Traveloug: Idukki Website',
    desc: 'Tourism website for Idukki, part of my Travel-Log repository.',
    href: 'https://github.com/shalbinthomas636/Travel-Log/tree/main/Idukki-Website',
    img: '/images/project-6.jpg',
    alt: 'Screenshot of the Traveloug Idukki website',
  },
];

export const services = [
  { icon: FiUser, title: 'Personal Branding', desc: 'Portfolio and personal brand design that makes your profile clear and memorable.' },
  { icon: FiZap, title: 'Product Launch', desc: 'A coordinated promotion plan that builds anticipation before and after release day.' },
  { icon: FiMessageCircle, title: 'Social Media Content', desc: 'Regular posts, visuals and captions that keep your audience engaged across platforms.' },
  { icon: FiTrendingUp, title: 'Ad Campaigns', desc: 'Targeted paid campaigns, from setup and creative to tracking and optimization.' },
];

// Current role. Dates and responsibilities are not included because they were not provided.
export const experience = [
  {
    role: 'Technical Intern',
    company: 'Infonix Solutions',
    location: 'Thodupuzha, Kerala',
    period: 'Present',
    current: true,
    summary: 'Currently working as a Technical Intern at Infonix Solutions, Thodupuzha, while completing my MCA.',
  },
];

export const education = [
  {
    years: 'Aug 2025 – Mar 2027 (expected)',
    title: 'Master of Computer Applications (MCA)',
    place: 'Santhigiri College of Computer Sciences, Vazhithala, Kerala',
    website: 'https://santhigiricollege.ac.in/',
    details: [['Course', 'MCA'], ['Score', 'CGPA 8.27 / 10'], ['Duration', 'Aug 2025 – Mar 2027 (expected)'], ['Location', 'Vazhithala, Kerala']],
  },
  {
    years: 'Sep 2022 – Mar 2025',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'Santhigiri College of Computer Sciences, Vazhithala, Kerala',
    website: 'https://santhigiricollege.ac.in/',
    details: [['Course', 'BCA'], ['Score', 'CGPA 7.21 / 10'], ['Duration', 'Sep 2022 – Mar 2025'], ['Location', 'Vazhithala, Kerala']],
  },
  {
    years: 'Jun 2020 – Mar 2022',
    title: 'Higher Secondary Education',
    place: 'St. Augustine’s HSS, Karimkunnam, Kerala',
    website: 'https://en.wikipedia.org/wiki/St._Augustine%27s_Higher_Secondary_School,_Karimkunnam',
    details: [['Course', 'Higher Secondary'], ['Score', '80%'], ['Duration', 'Jun 2020 – Mar 2022'], ['Location', 'Karimkunnam, Kerala']],
  },
  {
    years: 'Jun 2019 – Mar 2020',
    title: 'High School Education',
    place: 'St. John’s HS, Kurumannu, Kerala',
    website: 'https://sjhs-kurumannu.web.app/',
    details: [['Course', 'High School'], ['Score', '88%'], ['Duration', 'Jun 2019 – Mar 2020'], ['Location', 'Kurumannu, Kerala']],
  },
];

// Each certificate opens its PDF in the in-page viewer.
export const certificates = [
  { title: 'Ethical Hacking 101', issuer: 'Simplilearn', date: '12 Jul 2026', code: '10461202', file: '/certificates/ethical-hacking-101.pdf' },
  { title: 'Machine Learning Using Python', issuer: 'Simplilearn', date: '12 Jul 2026', code: '10460786', file: '/certificates/machine-learning-python.pdf' },
  { title: 'AI Python for Beginners', issuer: 'Simplilearn', date: '12 Jul 2026', code: '10459240', file: '/certificates/ai-python-beginners.pdf' },
  { title: 'Introduction to Operating Systems', issuer: 'NPTEL · IIT Madras', date: 'Jul – Sep 2026', score: '55%', file: '/certificates/nptel-operating-systems.pdf' },
  { title: 'Introduction to Internet of Things', issuer: 'NPTEL · IIT Kharagpur', date: 'Jul – Oct 2026', score: '64%', elite: true, file: '/certificates/nptel-internet-of-things.pdf' },
  { title: 'Programming in Java', issuer: 'NPTEL · IIT Kharagpur', date: 'Jul – Oct 2024', score: '55%', file: '/certificates/nptel-programming-java.pdf' },
  { title: 'Cloud Computing', issuer: 'NPTEL · IIT Kharagpur', date: 'Jan – Apr 2024', score: '60%', elite: true, file: '/certificates/nptel-cloud-computing.pdf' },
];

export const achievements = [
  { icon: FiUsers, year: null, title: 'National Service Scheme (NSS)', desc: 'Active member of the NSS community service programme.' },
  { icon: FiAward, year: null, title: 'Bharat Scouts and Guides', desc: 'Member of Bharat Scouts and Guides, building teamwork and leadership.' },
];

export const interests = ['Machine Learning', 'Web Development', 'Ethical Hacking', 'Cloud Computing', 'Community Service'];

export const navLinks = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['services', 'Services'], ['experience', 'Experience'], ['education', 'Education'], ['certificates', 'Certificates'],
  ['achievements', 'Achievements'], ['contact', 'Contact'],
];

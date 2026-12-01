/** Portfolio content adapted from Pillutla Mohan's uploaded resume. */
export type Palette = { from: string; via: string; to: string; accent: string };
export const profile = {
  fullName: 'Pillutla Mohan', displayName: 'Mohan', firstName: 'MOHAN', seriesTag: 'THE SERIES',
  originalLabel: 'A MOHAN ORIGINAL', role: 'Computer Science Engineer',
  tagline: ['Python', 'AI / ML', 'Web Development'],
  intro: 'B.Tech Computer Science Engineering (AI & ML) graduate with hands-on internship experience in machine learning, natural language processing, data analysis and full-stack web development. Interested in building practical, data-driven applications and solving real-world problems.',
  location: 'Hyderabad, Telangana, India', email: 'Pillutlamohan44@gmail.com',
  links: { linkedin: 'https://linkedin.com/in/mohan6595', github: 'https://github.com/mohan6595' },
  resumePdf: '/assets/Pillutla_Mohan_Resume.pdf',
  portrait: { src: '/assets/mohan-portrait-720.webp', srcSet: '/assets/mohan-portrait-420.webp 420w, /assets/mohan-portrait-720.webp 720w, /assets/mohan-portrait-1100.webp 1100w', alt: 'Portrait of Mohan' },
  interests: ['Machine Learning', 'Data Analytics', 'Python Full-Stack Development'],
};
export const education = [
  { school: 'Guru Nanak Institute of Technology', place: 'Hyderabad, India', degree: 'B.Tech — Computer Science Engineering (AI & ML)', period: '2022 – 2026', score: 'B.Tech' },
  { school: 'TSWRIES, Annapureddypalli', place: 'India', degree: 'Senior Secondary Education — MPC', period: '2020 – 2022', score: 'MPC' },
];
export const experience = [
  { company: 'AICTE · Microsoft Edunet Foundation', role: 'AI/ML Intern', place: 'Internship', period: 'Internship', points: ['Built and evaluated machine learning models for real-world datasets using Scikit-learn, NumPy and Pandas.', 'Applied natural language processing techniques for text classification tasks.'] },
  { company: 'Internship Studio', role: 'Machine Learning Intern', place: 'Internship', period: 'Internship', points: ['Delivered an end-to-end YouTube Ad Views prediction project using regression models.', 'Performed data analysis to identify engagement patterns and optimize model inputs.'] },
  { company: 'MotionCut', role: 'Web Development Intern', place: 'Internship', period: 'Internship', points: ['Built dynamic full-stack web applications with front-end, back-end and database integration.'] },
];
export type Metric = { value: string; label: string };
export type Project = { id: string; title: string; year: string; genre: string; logline: string; stack: string[]; build: string[]; features: string[]; metrics: Metric[]; github?: string; palette: Palette; motif: 'shield' | 'flow' | 'tenants' };
const crimson: Palette = { from:'#24060b',via:'#6e0d1d',to:'#09070a',accent:'#ff3d5a' };
const amber: Palette = { from:'#1c1003',via:'#6b3c06',to:'#0a0806',accent:'#ffb547' };
const ocean: Palette = { from:'#04121f',via:'#0f4c6e',to:'#05080d',accent:'#4cc9ff' };
const violet: Palette = { from:'#120822',via:'#3d1a6e',to:'#07060c',accent:'#b98bff' };
export const projects: Project[] = [
 { id:'student-support-ai', title:'AI Psychological Support for Students', year:'2026', genre:'AI • Machine Learning', logline:'An AI-based system designed to support the assessment of student psychological well-being.', stack:['Python','CatBoost','Machine Learning','Data Preprocessing'], build:['Worked with a mental-health dataset containing PHQ-9, demographic, academic and psychological data.','Cleaned and preprocessed the dataset and trained a CatBoost classification model to predict four depression-level categories.','Evaluated the model using accuracy, precision, recall and F1-score.'], features:['Four output categories: No Depression, Mild, Moderate and Severe','Dataset cleaning and preprocessing','CatBoost classification','Model evaluation using standard metrics'], metrics:[{value:'4',label:'prediction categories'},{value:'PHQ-9',label:'assessment data'}], palette:crimson, motif:'shield' },
 { id:'youtube-ad-views', title:'YouTube Ad View Prediction', year:'2026', genre:'Machine Learning • Data Analysis', logline:'A regression-based machine learning project to estimate views for YouTube advertisements.', stack:['Python','Pandas','NumPy','Machine Learning'], build:['Collected, cleaned and preprocessed historical advertisement data using Pandas.','Trained a regression model to predict advertisement views from historical data.','Analyzed engagement patterns and optimized model inputs.'], features:['Data cleaning and preprocessing','Regression modelling','Engagement pattern analysis','Ad view prediction'], metrics:[{value:'ML',label:'regression project'},{value:'Python',label:'core language'}], palette:amber, motif:'flow' },
 { id:'fitness-tracker', title:'Personal Fitness Tracker', year:'2026', genre:'Python • Machine Learning', logline:'A Python-based application to track fitness metrics and generate useful activity insights.', stack:['Python','Machine Learning','Data Analysis'], build:['Developed a fitness tracking application to monitor health metrics.','Used machine learning to predict calories burned and generate fitness insights from data analysis.'], features:['Fitness metric tracking','Calories-burned prediction','Data-driven fitness insights'], metrics:[{value:'ML',label:'calorie prediction'},{value:'Python',label:'application'}], palette:ocean, motif:'tenants' },
];
export type Achievement = { id:string; title:string; org:string; detail:string; laurel:string; link?:string };
export const achievements: Achievement[] = [
 {id:'micro1',title:'Outstanding Performance',org:'micro1 AI Interview',detail:'Certified for outstanding performance in the micro1 AI Interview in September 2026.',laurel:'September 2026'},
 {id:'aict',title:'AICTE Internship',org:'Microsoft Edunet Foundation',detail:'Foundations of AI internship.',laurel:'Internship'},
 {id:'ml-intern',title:'Machine Learning Internship',org:'Internship Studio',detail:'Completed a machine learning internship.',laurel:'Internship'},
 {id:'web-intern',title:'Web Development Internship',org:'MotionCut',detail:'Completed a web development internship.',laurel:'Internship'},
];
export type Certification = { issuer:string; name:string; link:string };
export const certifications: Certification[] = [
 {issuer:'micro1',name:'Outstanding Performance in AI Interview',link:'https://micro1.ai'},
 {issuer:'AICTE',name:'Foundations of AI — Microsoft Edunet Foundation',link:'https://internship.aicte-india.org/'},
 {issuer:'Internship Studio',name:'Machine Learning Internship',link:'https://internshipstudio.com/'},
 {issuer:'MotionCut',name:'Web Development Internship',link:'https://motioncut.com/'},
 {issuer:'GeeksforGeeks',name:'Python Programming',link:'https://www.geeksforgeeks.org/'},
];
export type Skill = { name:string; mono:string; note?:string };
export type SkillCategory = { id:string; title:string; subtitle:string; skills:Skill[] };
export const skillCategories: SkillCategory[] = [
 {id:'languages',title:'Programming Languages',subtitle:'Languages listed on the resume',skills:[{name:'Python',mono:'Py'},{name:'Java',mono:'Jv'},{name:'C',mono:'C'},{name:'JavaScript',mono:'Js'}]},
 {id:'libraries',title:'Frameworks & Libraries',subtitle:'Web and machine learning tools',skills:[{name:'HTML5',mono:'Ht'},{name:'CSS3',mono:'Cs'},{name:'Flask',mono:'Fl'}]},
 {id:'data',title:'Data & Databases',subtitle:'Working with data',skills:[{name:'SQL',mono:'Sq'},{name:'Excel',mono:'Xl'},{name:'Pandas',mono:'Pd'},{name:'NumPy',mono:'Np'},{name:'Scikit-learn',mono:'Sk'},{name:'CatBoost',mono:'Cb'}]},
 {id:'tools',title:'Developer Tools',subtitle:'Development workflow',skills:[{name:'Git',mono:'Gt'},{name:'VS Code',mono:'Vs'}]},
 {id:'core',title:'Core Competencies',subtitle:'Computer science and AI',skills:[{name:'Machine Learning',mono:'Ml'},{name:'Artificial Intelligence',mono:'Ai'},{name:'NLP',mono:'Nl'},{name:'OOP',mono:'Oo'},{name:'Data Structures & Algorithms',mono:'Ds'}]},
];
export const skillEvidence: Record<string,string[]> = { Python:['AI Psychological Support for Students','YouTube Ad View Prediction','Personal Fitness Tracker'], 'Machine Learning':['AI Psychological Support for Students','YouTube Ad View Prediction','Personal Fitness Tracker'], Pandas:['YouTube Ad View Prediction','AI/ML Internship'], NumPy:['AI/ML Internship','YouTube Ad View Prediction'], Flask:['Web development skills'], SQL:['Technical skills listed on resume'], Excel:['Technical skills listed on resume'], Java:['Technical skills listed on resume'], C:['Technical skills listed on resume'], JavaScript:['Technical skills listed on resume'], Git:['Developer tools listed on resume'], 'VS Code':['Developer tools listed on resume'], NLP:['AI/ML Internship'] };
export type Episode = { code:string; title:string; description:string; tags:string[]; runtime:string; palette:Palette };
export type Season = { number:number; title:string; period:string; synopsis:string; episodes:Episode[] };
export const seasons: Season[] = [
 {number:1,title:'The Foundation',period:'2020 – 2022',synopsis:'Senior secondary education with Mathematics, Physics and Chemistry.',episodes:[{code:'S01 E01',title:'The MPC Years',description:'Senior Secondary Education (MPC) at TSWRIES, Annapureddypalli.',tags:['MPC','Senior Secondary'],runtime:'2020 – 2022',palette:amber}]},
 {number:2,title:'The Engineer',period:'2022 – 2026',synopsis:'B.Tech in Computer Science Engineering (AI & ML) at Guru Nanak Institute of Technology, Hyderabad.',episodes:[{code:'S02 E01',title:'Computer Science',description:'B.Tech in Computer Science Engineering with Artificial Intelligence & Machine Learning.',tags:['B.Tech','CSE','AI & ML'],runtime:'2022 – 2026',palette:violet}]},
 {number:3,title:'Learning by Building',period:'Internships',synopsis:'Hands-on exposure to AI, machine learning and web development.',episodes:[{code:'S03 E01',title:'AI / ML Intern',description:'AICTE and Microsoft Edunet Foundation — machine learning models, datasets and NLP text classification.',tags:['Python','Scikit-learn','NLP'],runtime:'Internship',palette:ocean},{code:'S03 E02',title:'Machine Learning Intern',description:'Internship Studio — YouTube Ad Views prediction and data analysis.',tags:['Regression','Pandas','NumPy'],runtime:'Internship',palette:amber},{code:'S03 E03',title:'Web Development Intern',description:'MotionCut — full-stack web applications with front-end, back-end and database integration.',tags:['HTML','CSS','Flask'],runtime:'Internship',palette:crimson}]},
 {number:4,title:'The Projects',period:'2026',synopsis:'Three practical projects across AI, machine learning and fitness tracking.',episodes:[{code:'S04 E01',title:'Student Support AI',description:'CatBoost-based classification using student mental-health data.',tags:['Python','CatBoost'],runtime:'Project',palette:crimson},{code:'S04 E02',title:'Ad View Prediction',description:'Regression modelling for YouTube advertisement views.',tags:['Pandas','NumPy'],runtime:'Project',palette:amber},{code:'S04 E03',title:'Fitness Tracker',description:'Python fitness tracking with calories-burned prediction.',tags:['Python','ML'],runtime:'Project',palette:ocean}]},
];
export type TopPick = {label:string;title:string;detail:string;palette:Palette};
export const topPicks: TopPick[] = [
 {label:'AI Project',title:'Student Support AI',detail:'CatBoost • PHQ-9 dataset',palette:crimson},
 {label:'Machine Learning',title:'YouTube Ad Views',detail:'Regression • Data Analysis',palette:amber},
 {label:'Python Project',title:'Fitness Tracker',detail:'Calories-burned prediction',palette:ocean},
 {label:'AI Internship',title:'AICTE + Microsoft',detail:'Foundations of AI',palette:violet},
 {label:'Development',title:'Web Applications',detail:'MotionCut internship',palette:amber},
 {label:'Recognition',title:'micro1 AI Interview',detail:'Outstanding Performance',palette:crimson},
];
export type IntroSlide = {kicker:string;title:string;lines:string[];chips?:string[]};
export const introSlides: IntroSlide[] = [
 {kicker:'Education',title:'B.Tech · CSE (AI & ML)',lines:['Guru Nanak Institute of Technology, Hyderabad','2022 – 2026'],chips:['Computer Science','AI & ML']},
 {kicker:'Skills',title:'Python. Data. AI.',lines:['Java, Python, C, JavaScript','Pandas, NumPy, Scikit-learn, Flask, SQL, Excel'],chips:['Python','Machine Learning','NLP']},
 {kicker:'Experience',title:'Three Internships',lines:['AI/ML Intern · AICTE + Microsoft Edunet Foundation','Machine Learning Intern · Internship Studio','Web Development Intern · MotionCut']},
 {kicker:'Projects',title:'Three Originals',lines:['AI Psychological Support for Students','YouTube Ad View Prediction','Personal Fitness Tracker']},
 {kicker:'Recognition',title:'A proud milestone',lines:['Outstanding Performance in micro1 AI Interview','AICTE Foundations of AI','Python Programming · GeeksforGeeks']},
 {kicker:'Next chapter',title:'Ready to build.',lines:['Interested in AI / ML, data analytics and Python full-stack development.']},
];
export type ProfileId = 'mohan'|'recruiter'|'developer'|'creative';
export type SectionId = 'about'|'journey'|'originals'|'picks'|'skills'|'moments'|'story';
const allSections: SectionId[] = ['about','journey','originals','picks','skills','moments','story'];
export const viewerProfiles: {id:ProfileId;name:string;blurb:string;color:string;order:SectionId[]}[] = [
 {id:'mohan',name:'Mohan',blurb:'The full series, in order',color:'#e5132b',order:allSections},
 {id:'recruiter',name:'Recruiter',blurb:'Resume, internships & skills first',color:'#4cc9ff',order:['story','moments','skills','originals','about','journey','picks']},
 {id:'developer',name:'Developer',blurb:'Projects, stack & learning journey first',color:'#46e3a8',order:['originals','skills','journey','moments','about','picks','story']},
 {id:'creative',name:'Creative',blurb:'The story arc & highlights first',color:'#ffb547',order:['journey','picks','originals','moments','about','skills','story']},
];
export const sectionMeta: Record<SectionId,{nav:string;card:string;meta:string;palette:Palette}> = {
 about:{nav:'About',card:'About Me',meta:'The Pilot • Education & profile',palette:violet},
 journey:{nav:'Journey',card:'My Journey',meta:`${seasons.length} Seasons • ${seasons.reduce((n,s)=>n+s.episodes.length,0)} Episodes`,palette:amber},
 originals:{nav:'Projects',card:'My Projects',meta:`${projects.length} Originals`,palette:crimson},
 picks:{nav:'Highlights',card:'Highlights',meta:'Selected resume highlights',palette:ocean},
 skills:{nav:'Skills',card:'My Skills',meta:`${skillCategories.length} Categories`,palette:violet},
 moments:{nav:'Achievements',card:'Achievements',meta:`${achievements.length} Highlights • ${certifications.length} Credentials`,palette:crimson},
 story:{nav:'Resume',card:'The Full Story',meta:'Resume • View & download',palette:amber},
};

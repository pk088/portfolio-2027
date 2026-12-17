export const profile = {
  name: 'Prajwal Kharat',
  title: 'React.js Developer / Frontend Engineer',
  email: 'prajwalkharat88@gmail.com',
  location: 'Pune, India',
  github: 'https://github.com/pk088',
  linkedin: 'https://www.linkedin.com/in/prajwal-kharat88',
  resume: `${import.meta.env.BASE_URL}Prajwal-Kharat-Resume.docx`,
}

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export const timeline = [
  { year: '2017', title: 'BCA, Barwale College, Jalna', note: 'Started with computer applications fundamentals.' },
  { year: '2020', title: 'MCA, SIOM, Pune', note: 'Graduated in 2022 with a CGPA of 8.87.' },
  { year: 'Feb 2023', title: 'React.js Intern, MaxoTag Technology', note: 'First professional React work: OTP login and registration.' },
  { year: 'Aug 2023', title: 'Software Developer, Codevizor Technologies', note: 'Three years of production React, APIs, SEO and AI integration.' },
  { year: '2027', title: 'Next chapter', note: 'Looking for React.js, Frontend and MERN Stack roles.' },
]

export const skillGroups = [
  { title: 'Frontend', color: '#FF5D3A', items: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Styled-Components', 'Responsive Design'] },
  { title: 'React Ecosystem', color: '#3D7BFF', items: ['React Hooks', 'Redux', 'React Router', 'Context API', 'Vite'] },
  { title: 'Backend & Data', color: '#0FA3A3', items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Axios', 'FastAPI'] },
  { title: 'AI & Search', color: '#FFB81C', items: ['LLM Integration', 'LangChain', 'RAG', 'Generative AI', 'Elasticsearch'] },
  { title: 'Languages', color: '#FF5D3A', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { title: 'Tools & Cloud', color: '#3D7BFF', items: ['Git', 'GitHub', 'VS Code', 'npm', 'Webpack', 'Azure', 'GitHub Pages'] },
]

export const experience = [
  {
    company: 'Codevizor Technologies',
    role: 'Software Developer',
    period: 'Aug 2023 – Sep 2026',
    place: 'Chh. Sambhajinagar, India',
    color: '#FF5D3A',
    points: [
      'Integrated AI features (LLM-powered functionality with LangChain and RAG) into an existing production web application, extending it with intelligent, context-aware capabilities.',
      'Made the application SEO-friendly with semantic HTML, meta tags and page performance work to improve search visibility and load speed.',
      'Developed and deployed new software features, resulting in a 20% improvement in overall system efficiency.',
      'Integrated and optimized RESTful APIs, reducing query response time by 30%.',
      'Translated UI/UX designs and wireframes into responsive, reusable React.js components.',
      'Collaborated with cross-functional teams to resolve 50+ technical issues within strict deadlines.',
    ],
    tech: ['React.js', 'JavaScript', 'REST APIs', 'Axios', 'LangChain', 'RAG', 'SEO', 'Git', 'Agile'],
  },
  {
    company: 'MaxoTag Technology',
    role: 'React.js Intern',
    period: 'Feb 2023 – Aug 2023',
    place: 'Pune, India',
    color: '#0FA3A3',
    points: [
      'Developed and maintained OTP-based login and registration workflows for secure authentication.',
      'Built reusable, responsive React.js components to improve maintainability and UI consistency.',
      'Integrated RESTful APIs for authentication, registration and dynamic data handling.',
      'Implemented form validation, error handling and responsive UI to improve reliability.',
    ],
    tech: ['React.js', 'JavaScript', 'REST APIs', 'Form Validation'],
  },
]

export const strengths = [
  { title: 'Component-based architecture', text: 'Reusable, composable React components that keep large interfaces easy to reason about.', color: '#FF5D3A' },
  { title: 'Responsive UI development', text: 'Designs and wireframes turned into layouts that work from phones to wide desktops.', color: '#3D7BFF' },
  { title: 'API integration', text: 'RESTful APIs integrated and tuned, including a 30% faster query response at work.', color: '#0FA3A3' },
  { title: 'State management', text: 'Redux and Context API for cart, session and filter state in real applications.', color: '#FFB81C' },
  { title: 'Performance & SEO', text: 'Debouncing, memoization and SEO-friendly markup so apps feel quick and get found.', color: '#FF5D3A' },
  { title: 'AI-powered features', text: 'LLM, LangChain and RAG capabilities added to an existing production application.', color: '#0FA3A3' },
]

export const learning = [
  'Next.js App Router',
  'React Server Components',
  'Advanced TypeScript patterns',
  'Modern state management',
  'Frontend performance optimization',
]

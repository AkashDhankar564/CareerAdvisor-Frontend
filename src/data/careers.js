// src/data/careers.js

export const careers = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    category: 'Technology',
    description: 'Design, develop and maintain software applications using various programming languages and frameworks.',
    overview: 'Software developers are the creative minds behind computer programs. They develop applications that allow people to do specific tasks on computers or other devices, or they develop the underlying systems that run the devices or control networks.',
    
    salaryRange: {
      entry: 70000,
      mid: 95000,
      senior: 120000,
      currency: 'USD'
    },
    
    growth: {
      rate: 25,
      outlook: 'Much faster than average',
      period: '2023-2033'
    },
    
    requiredSkills: [
      { name: 'Programming Languages', level: 'essential', category: 'technical' },
      { name: 'Problem Solving', level: 'essential', category: 'soft' },
      { name: 'System Design', level: 'important', category: 'technical' },
      { name: 'Version Control (Git)', level: 'important', category: 'technical' },
      { name: 'Database Management', level: 'important', category: 'technical' },
      { name: 'API Development', level: 'good-to-have', category: 'technical' },
      { name: 'Cloud Platforms', level: 'good-to-have', category: 'technical' },
      { name: 'Agile Methodologies', level: 'good-to-have', category: 'soft' }
    ],
    
    interests: ['technology', 'analytical', 'innovation'],
    subjects: ['mathematics', 'science'],
    workEnvironment: {
      type: 'flexible',
      schedule: 'Full-time, flexible hours',
      location: 'Office, Remote, or Hybrid',
      teamSize: 'Small to large teams',
      pace: 'Fast-paced with deadlines'
    },
    
    careerPath: [
      { title: 'Junior Software Developer', experience: '0-2 years', salary: '60k-80k' },
      { title: 'Software Developer', experience: '2-5 years', salary: '80k-110k' },
      { title: 'Senior Software Developer', experience: '5-8 years', salary: '110k-140k' },
      { title: 'Lead Developer', experience: '8+ years', salary: '130k-170k' }
    ],
    
    courses: ['web-dev-bootcamp', 'data-structures', 'system-design']
  },
  
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Technology',
    description: 'Analyze data to help organizations make better decisions through insights and visualizations.',
    overview: 'Data analysts collect, process, and perform statistical analyses on large datasets. They discover how data can be used to answer questions and solve problems.',
    
    salaryRange: {
      entry: 60000,
      mid: 77000,
      senior: 95000,
      currency: 'USD'
    },
    
    growth: {
      rate: 35,
      outlook: 'Much faster than average',
      period: '2023-2033'
    },
    
    requiredSkills: [
      { name: 'Statistics', level: 'essential', category: 'technical' },
      { name: 'SQL', level: 'essential', category: 'technical' },
      { name: 'Python/R', level: 'essential', category: 'technical' },
      { name: 'Data Visualization', level: 'important', category: 'technical' },
      { name: 'Excel', level: 'important', category: 'technical' },
      { name: 'Critical Thinking', level: 'essential', category: 'soft' },
      { name: 'Business Acumen', level: 'important', category: 'soft' }
    ],
    
    interests: ['analytical', 'data', 'business'],
    subjects: ['mathematics', 'business'],
    workEnvironment: {
      type: 'structured',
      schedule: 'Full-time, regular hours',
      location: 'Office or Hybrid',
      teamSize: 'Small to medium teams',
      pace: 'Moderate pace'
    },
    
    careerPath: [
      { title: 'Junior Data Analyst', experience: '0-2 years', salary: '50k-70k' },
      { title: 'Data Analyst', experience: '2-5 years', salary: '70k-95k' },
      { title: 'Senior Data Analyst', experience: '5-8 years', salary: '95k-120k' },
      { title: 'Lead Data Analyst', experience: '8+ years', salary: '120k-150k' }
    ],
    
    courses: ['python-data-analysis', 'sql-fundamentals', 'tableau-basics']
  },
  
  {
    id: 'ux-ui-designer',
    title: 'UX/UI Designer',
    category: 'Creative',
    description: 'Create intuitive and beautiful user experiences for digital products.',
    overview: 'UX/UI designers research, design, and refine the user experience and interface of digital products, ensuring they are both functional and aesthetically pleasing.',
    
    salaryRange: {
      entry: 65000,
      mid: 87000,
      senior: 110000,
      currency: 'USD'
    },
    
    growth: {
      rate: 23,
      outlook: 'Faster than average',
      period: '2023-2033'
    },
    
    requiredSkills: [
      { name: 'Design Tools (Figma, Sketch)', level: 'essential', category: 'technical' },
      { name: 'User Research', level: 'essential', category: 'technical' },
      { name: 'Wireframing', level: 'essential', category: 'technical' },
      { name: 'Prototyping', level: 'important', category: 'technical' },
      { name: 'Visual Design', level: 'important', category: 'creative' },
      { name: 'Empathy', level: 'essential', category: 'soft' },
      { name: 'Communication', level: 'important', category: 'soft' }
    ],
    
    interests: ['creative', 'technology', 'problem-solving'],
    subjects: ['arts', 'design'],
    workEnvironment: {
      type: 'creative',
      schedule: 'Full-time, flexible',
      location: 'Office, Remote, or Hybrid',
      teamSize: 'Small to medium teams',
      pace: 'Moderate to fast-paced'
    },
    
    careerPath: [
      { title: 'Junior UX/UI Designer', experience: '0-2 years', salary: '55k-75k' },
      { title: 'UX/UI Designer', experience: '2-5 years', salary: '75k-105k' },
      { title: 'Senior UX/UI Designer', experience: '5-8 years', salary: '105k-135k' },
      { title: 'Lead Designer', experience: '8+ years', salary: '130k-170k' }
    ],
    
    courses: ['ux-design-fundamentals', 'figma-mastery', 'design-systems']
  },
  
  {
    id: 'product-manager',
    title: 'Product Manager',
    category: 'Business',
    description: 'Guide product development from concept to launch, balancing user needs with business goals.',
    overview: 'Product managers define product strategy, prioritize features, coordinate with engineering and design teams, and ensure successful product launches.',
    
    salaryRange: {
      entry: 80000,
      mid: 110000,
      senior: 140000,
      currency: 'USD'
    },
    
    growth: {
      rate: 22,
      outlook: 'Faster than average',
      period: '2023-2033'
    },
    
    requiredSkills: [
      { name: 'Strategic Thinking', level: 'essential', category: 'soft' },
      { name: 'Communication', level: 'essential', category: 'soft' },
      { name: 'Leadership', level: 'essential', category: 'soft' },
      { name: 'Market Analysis', level: 'important', category: 'business' },
      { name: 'Agile/Scrum', level: 'important', category: 'technical' },
      { name: 'Analytics', level: 'important', category: 'technical' },
      { name: 'Technical Knowledge', level: 'good-to-have', category: 'technical' }
    ],
    
    interests: ['business', 'technology', 'leadership'],
    subjects: ['business', 'communication'],
    workEnvironment: {
      type: 'dynamic',
      schedule: 'Full-time, flexible but demanding',
      location: 'Office or Hybrid',
      teamSize: 'Cross-functional teams',
      pace: 'Fast-paced'
    },
    
    careerPath: [
      { title: 'Associate Product Manager', experience: '0-2 years', salary: '70k-95k' },
      { title: 'Product Manager', experience: '2-5 years', salary: '95k-130k' },
      { title: 'Senior Product Manager', experience: '5-8 years', salary: '130k-170k' },
      { title: 'Director of Product', experience: '8+ years', salary: '170k-220k' }
    ],
    
    courses: ['product-management-101', 'agile-scrum', 'product-analytics']
  },
  
  {
    id: 'digital-marketing',
    title: 'Digital Marketing Specialist',
    category: 'Marketing',
    description: 'Develop and execute online marketing campaigns to drive brand awareness and sales.',
    overview: 'Digital marketing specialists create strategies to promote products or services online using various channels like social media, email, and search engines.',
    
    salaryRange: {
      entry: 50000,
      mid: 67000,
      senior: 85000,
      currency: 'USD'
    },
    
    growth: {
      rate: 19,
      outlook: 'Faster than average',
      period: '2023-2033'
    },
    
    requiredSkills: [
      { name: 'SEO/SEM', level: 'essential', category: 'technical' },
      { name: 'Content Marketing', level: 'essential', category: 'creative' },
      { name: 'Social Media Marketing', level: 'essential', category: 'creative' },
      { name: 'Analytics (Google Analytics)', level: 'important', category: 'technical' },
      { name: 'Email Marketing', level: 'important', category: 'technical' },
      { name: 'Creativity', level: 'essential', category: 'soft' },
      { name: 'Communication', level: 'important', category: 'soft' }
    ],
    
    interests: ['creative', 'business', 'communication'],
    subjects: ['business', 'communication'],
    workEnvironment: {
      type: 'dynamic',
      schedule: 'Full-time, flexible',
      location: 'Office, Remote, or Hybrid',
      teamSize: 'Small to medium teams',
      pace: 'Fast-paced'
    },
    
    careerPath: [
      { title: 'Marketing Coordinator', experience: '0-2 years', salary: '40k-55k' },
      { title: 'Digital Marketing Specialist', experience: '2-5 years', salary: '55k-80k' },
      { title: 'Senior Marketing Specialist', experience: '5-8 years', salary: '80k-105k' },
      { title: 'Marketing Manager', experience: '8+ years', salary: '100k-135k' }
    ],
    
    courses: ['digital-marketing-fundamentals', 'google-ads', 'social-media-strategy']
  }
];

export const courses = {
  'web-dev-bootcamp': {
    id: 'web-dev-bootcamp',
    title: 'Complete Web Development Bootcamp',
    provider: 'Udemy',
    duration: '65 hours',
    level: 'Beginner',
    rating: 4.7,
    students: '340k',
    price: 89.99,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
    url: 'https://www.udemy.com'
  },
  'data-structures': {
    id: 'data-structures',
    title: 'Data Structures and Algorithms',
    provider: 'Coursera',
    duration: '4 months',
    level: 'Intermediate',
    rating: 4.8,
    students: '180k',
    price: 49,
    priceType: 'monthly',
    skills: ['Algorithms', 'Data Structures', 'Problem Solving'],
    url: 'https://www.coursera.org'
  },
  'system-design': {
    id: 'system-design',
    title: 'System Design Fundamentals',
    provider: 'educative.io',
    duration: '12 hours',
    level: 'Advanced',
    rating: 4.6,
    students: '95k',
    price: 59,
    skills: ['System Design', 'Architecture', 'Scalability'],
    url: 'https://www.educative.io'
  },
  'python-data-analysis': {
    id: 'python-data-analysis',
    title: 'Python for Data Analysis',
    provider: 'DataCamp',
    duration: '8 weeks',
    level: 'Beginner',
    rating: 4.7,
    students: '250k',
    price: 39,
    priceType: 'monthly',
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    url: 'https://www.datacamp.com'
  },
  'sql-fundamentals': {
    id: 'sql-fundamentals',
    title: 'SQL Fundamentals',
    provider: 'Codecademy',
    duration: '6 weeks',
    level: 'Beginner',
    rating: 4.6,
    students: '180k',
    price: 19.99,
    priceType: 'monthly',
    skills: ['SQL', 'Database Design', 'Queries'],
    url: 'https://www.codecademy.com'
  },
  'tableau-basics': {
    id: 'tableau-basics',
    title: 'Tableau for Data Visualization',
    provider: 'Pluralsight',
    duration: '4 hours',
    level: 'Beginner',
    rating: 4.5,
    students: '85k',
    price: 29,
    priceType: 'monthly',
    skills: ['Tableau', 'Data Visualization', 'Dashboards'],
    url: 'https://www.pluralsight.com'
  },
  'ux-design-fundamentals': {
    id: 'ux-design-fundamentals',
    title: 'UX Design Fundamentals',
    provider: 'Interaction Design Foundation',
    duration: '5 weeks',
    level: 'Beginner',
    rating: 4.8,
    students: '120k',
    price: 16,
    priceType: 'monthly',
    skills: ['User Research', 'Wireframing', 'Prototyping'],
    url: 'https://www.interaction-design.org'
  },
  'figma-mastery': {
    id: 'figma-mastery',
    title: 'Figma UI/UX Design',
    provider: 'Udemy',
    duration: '12 hours',
    level: 'Intermediate',
    rating: 4.7,
    students: '95k',
    price: 79.99,
    skills: ['Figma', 'UI Design', 'Prototyping'],
    url: 'https://www.udemy.com'
  },
  'design-systems': {
    id: 'design-systems',
    title: 'Design Systems with Figma',
    provider: 'Frontend Masters',
    duration: '8 hours',
    level: 'Advanced',
    rating: 4.8,
    students: '45k',
    price: 39,
    priceType: 'monthly',
    skills: ['Design Systems', 'Component Libraries', 'Design Tokens'],
    url: 'https://www.frontendmasters.com'
  },
  'product-management-101': {
    id: 'product-management-101',
    title: 'Product Management 101',
    provider: 'Product School',
    duration: '6 weeks',
    level: 'Beginner',
    rating: 4.6,
    students: '65k',
    price: 299,
    skills: ['Product Strategy', 'Roadmapping', 'Stakeholder Management'],
    url: 'https://www.productschool.com'
  },
  'agile-scrum': {
    id: 'agile-scrum',
    title: 'Agile and Scrum Fundamentals',
    provider: 'LinkedIn Learning',
    duration: '2 hours',
    level: 'Beginner',
    rating: 4.5,
    students: '150k',
    price: 29.99,
    priceType: 'monthly',
    skills: ['Agile', 'Scrum', 'Sprint Planning'],
    url: 'https://www.linkedin.com/learning'
  },
  'product-analytics': {
    id: 'product-analytics',
    title: 'Product Analytics and Metrics',
    provider: 'Reforge',
    duration: '4 weeks',
    level: 'Intermediate',
    rating: 4.7,
    students: '35k',
    price: 1995,
    skills: ['Product Analytics', 'Metrics', 'A/B Testing'],
    url: 'https://www.reforge.com'
  },
  'digital-marketing-fundamentals': {
    id: 'digital-marketing-fundamentals',
    title: 'Digital Marketing Fundamentals',
    provider: 'Google Digital Garage',
    duration: '40 hours',
    level: 'Beginner',
    rating: 4.6,
    students: '500k',
    price: 0,
    skills: ['Digital Marketing', 'SEO', 'Social Media'],
    url: 'https://learndigital.withgoogle.com'
  },
  'google-ads': {
    id: 'google-ads',
    title: 'Google Ads Certification',
    provider: 'Google Skillshop',
    duration: '8 hours',
    level: 'Intermediate',
    rating: 4.5,
    students: '200k',
    price: 0,
    skills: ['Google Ads', 'PPC', 'Campaign Management'],
    url: 'https://skillshop.withgoogle.com'
  },
  'social-media-strategy': {
    id: 'social-media-strategy',
    title: 'Social Media Marketing Strategy',
    provider: 'HubSpot Academy',
    duration: '6 hours',
    level: 'Beginner',
    rating: 4.6,
    students: '180k',
    price: 0,
    skills: ['Social Media', 'Content Strategy', 'Community Management'],
    url: 'https://academy.hubspot.com'
  }
};
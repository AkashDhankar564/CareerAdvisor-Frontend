// src/data/questions.js

export const questions = [
  {
    id: 'q1',
    category: 'interests',
    question: 'Which activities do you enjoy most in your free time?',
    type: 'multiple',
    options: [
      { value: 'building', label: 'Building or fixing things', interests: ['technology', 'engineering'] },
      { value: 'art', label: 'Creating art or music', interests: ['creative', 'arts'] },
      { value: 'puzzles', label: 'Solving puzzles or math problems', interests: ['analytical', 'technology'] },
      { value: 'helping', label: 'Helping others with their problems', interests: ['healthcare', 'social'] },
      { value: 'organizing', label: 'Organizing events or leading groups', interests: ['business', 'management'] },
      { value: 'research', label: 'Reading or researching topics', interests: ['research', 'academic'] }
    ]
  },
  {
    id: 'q2',
    category: 'interests',
    question: 'What type of projects excite you the most?',
    type: 'single',
    options: [
      { value: 'tech', label: 'Technology and innovation', interests: ['technology', 'innovation'] },
      { value: 'social', label: 'Social impact and community service', interests: ['social', 'nonprofit'] },
      { value: 'business', label: 'Business and entrepreneurship', interests: ['business', 'entrepreneurship'] },
      { value: 'creative', label: 'Creative and artistic endeavors', interests: ['creative', 'arts'] },
      { value: 'science', label: 'Scientific research and discovery', interests: ['research', 'science'] },
      { value: 'health', label: 'Healthcare and wellness', interests: ['healthcare', 'wellness'] }
    ]
  },
  {
    id: 'q3',
    category: 'skills',
    question: 'Rate your comfort level with technical tools',
    type: 'scale',
    scaleMin: 1,
    scaleMax: 5,
    scaleLabels: { min: 'Not comfortable', max: 'Very comfortable' }
  },
  {
    id: 'q4',
    category: 'skills',
    question: 'Have you had experience with any of these?',
    type: 'multiple',
    options: [
      { value: 'programming', label: 'Programming or coding', skills: ['programming', 'technical'] },
      { value: 'data', label: 'Data analysis or statistics', skills: ['analytical', 'data'] },
      { value: 'design', label: 'Design software (Photoshop, Figma)', skills: ['design', 'creative'] },
      { value: 'video', label: 'Video editing or content creation', skills: ['creative', 'media'] },
      { value: 'speaking', label: 'Public speaking or presentations', skills: ['communication', 'leadership'] },
      { value: 'writing', label: 'Writing or journalism', skills: ['communication', 'writing'] },
      { value: 'none', label: 'None of the above', skills: [] }
    ]
  },
  {
    id: 'q5',
    category: 'academic',
    question: 'Which subjects do you perform best in?',
    type: 'multiple',
    options: [
      { value: 'math', label: 'Mathematics', subjects: ['mathematics', 'analytical'] },
      { value: 'science', label: 'Science (Physics, Chemistry, Biology)', subjects: ['science', 'research'] },
      { value: 'languages', label: 'Languages and Literature', subjects: ['languages', 'communication'] },
      { value: 'social', label: 'Social Sciences', subjects: ['social', 'humanities'] },
      { value: 'arts', label: 'Arts and Design', subjects: ['arts', 'creative'] },
      { value: 'business', label: 'Business and Economics', subjects: ['business', 'analytical'] }
    ]
  },
  {
    id: 'q6',
    category: 'preferences',
    question: 'What work environment appeals to you?',
    type: 'single',
    options: [
      { value: 'office', label: 'Office with structured hours', environment: 'structured' },
      { value: 'remote', label: 'Remote and flexible', environment: 'flexible' },
      { value: 'fieldwork', label: 'Hands-on fieldwork', environment: 'active' },
      { value: 'startup', label: 'Fast-paced startup environment', environment: 'dynamic' },
      { value: 'lab', label: 'Laboratory or research facility', environment: 'research' },
      { value: 'studio', label: 'Creative studio', environment: 'creative' }
    ]
  },
  {
    id: 'q7',
    category: 'preferences',
    question: 'How do you prefer to work?',
    type: 'single',
    options: [
      { value: 'team', label: 'Collaborating with teams', workStyle: 'collaborative' },
      { value: 'independent', label: 'Working independently', workStyle: 'independent' },
      { value: 'mix', label: 'Mix of both', workStyle: 'flexible' }
    ]
  },
  {
    id: 'q8',
    category: 'values',
    question: 'What matters most to you in a career?',
    type: 'ranking',
    maxSelections: 3,
    options: [
      { value: 'salary', label: 'High salary potential', priority: 'financial' },
      { value: 'impact', label: 'Making a positive impact', priority: 'purpose' },
      { value: 'creativity', label: 'Creative expression', priority: 'creative' },
      { value: 'security', label: 'Job security and stability', priority: 'stability' },
      { value: 'growth', label: 'Career growth opportunities', priority: 'advancement' },
      { value: 'balance', label: 'Work-life balance', priority: 'lifestyle' }
    ]
  }
];

export const assessments = {
  coding: {
    id: 'coding_assessment',
    title: 'Coding Assessment',
    description: '5 minute puzzle - measures problem solving',
    duration: 5,
    questions: [
      {
        id: 'c1',
        question: 'What will be the output of this code?\nfor i in range(3):\n    print(i)',
        options: ['0 1 2', '1 2 3', '0 1 2 3', 'Error'],
        correct: 0
      },
      {
        id: 'c2',
        question: 'Which data structure uses LIFO principle?',
        options: ['Queue', 'Stack', 'Array', 'Tree'],
        correct: 1
      }
    ]
  },
  aptitude: {
    id: 'aptitude_assessment',
    title: 'Aptitude Test',
    description: '10 minute test - logical reasoning',
    duration: 10,
    questions: [
      {
        id: 'a1',
        question: 'If A = 1, B = 2, C = 3, what is the value of CAB?',
        options: ['312', '321', '123', '132'],
        correct: 0
      },
      {
        id: 'a2',
        question: 'Complete the sequence: 2, 6, 12, 20, __',
        options: ['28', '30', '32', '24'],
        correct: 1
      }
    ]
  }
};
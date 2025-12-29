// src/utils/api.js

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Generic fetch wrapper with error handling
 */
const fetchWithAuth = async (url, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    }
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// ==================== Authentication ====================

export const auth = {
  signup: async (userData) => {
    return fetchWithAuth('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  login: async (credentials) => {
    const response = await fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
    
    if (response.token) {
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
    }
    
    return response;
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

// ==================== Onboarding ====================

export const onboarding = {
  getQuestions: async () => {
    return fetchWithAuth('/onboarding/questions');
  },

  submitAnswers: async (userId, answers) => {
    return fetchWithAuth('/onboarding/answers', {
      method: 'POST',
      body: JSON.stringify({ userId, answers })
    });
  },

  updateProfile: async (userId, profileData) => {
    return fetchWithAuth(`/students/${userId}/profile`, {
      method: 'PUT',
      body: JSON.stringify(profileData)
    });
  }
};

// ==================== Assessments ====================

export const assessments = {
  getAssessment: async (assessmentId) => {
    return fetchWithAuth(`/assessments/${assessmentId}`);
  },

  submitAssessment: async (userId, assessmentId, answers) => {
    return fetchWithAuth('/assessments/submit', {
      method: 'POST',
      body: JSON.stringify({ userId, assessmentId, answers })
    });
  },

  getResults: async (userId, assessmentId) => {
    return fetchWithAuth(`/assessments/results/${userId}/${assessmentId}`);
  }
};

// ==================== Careers ====================

export const careers = {
  getAll: async () => {
    return fetchWithAuth('/careers');
  },

  getById: async (careerId) => {
    return fetchWithAuth(`/careers/${careerId}`);
  },

  getMatches: async (userId) => {
    return fetchWithAuth(`/careers/matches/${userId}`);
  },

  search: async (query, filters = {}) => {
    const params = new URLSearchParams({
      q: query,
      ...filters
    });
    return fetchWithAuth(`/careers/search?${params}`);
  },

  saveCareer: async (userId, careerId) => {
    return fetchWithAuth('/students/save-career', {
      method: 'POST',
      body: JSON.stringify({ userId, careerId })
    });
  },

  unsaveCareer: async (userId, careerId) => {
    return fetchWithAuth(`/students/save-career/${careerId}`, {
      method: 'DELETE',
      body: JSON.stringify({ userId })
    });
  },

  getSavedCareers: async (userId) => {
    return fetchWithAuth(`/students/${userId}/saved-careers`);
  }
};

// ==================== Courses ====================

export const courses = {
  getAll: async () => {
    return fetchWithAuth('/courses');
  },

  getById: async (courseId) => {
    return fetchWithAuth(`/courses/${courseId}`);
  },

  getRecommended: async (careerIds) => {
    const params = new URLSearchParams({
      careers: careerIds.join(',')
    });
    return fetchWithAuth(`/courses/recommended?${params}`);
  },

  getBySkill: async (skillName) => {
    return fetchWithAuth(`/courses/skill/${encodeURIComponent(skillName)}`);
  }
};

// ==================== Student Dashboard ====================

export const students = {
  getProfile: async (userId) => {
    return fetchWithAuth(`/students/${userId}`);
  },

  getDashboard: async (userId) => {
    return fetchWithAuth(`/students/${userId}/dashboard`);
  },

  updatePreferences: async (userId, preferences) => {
    return fetchWithAuth(`/students/${userId}/preferences`, {
      method: 'PUT',
      body: JSON.stringify(preferences)
    });
  },

  getProgress: async (userId) => {
    return fetchWithAuth(`/students/${userId}/progress`);
  }
};

// ==================== Counselor ====================

export const counselor = {
  getCohorts: async () => {
    return fetchWithAuth('/counselor/cohorts');
  },

  getCohortAnalytics: async (cohortId) => {
    return fetchWithAuth(`/counselor/analytics/${cohortId}`);
  },

  getStudentsAtRisk: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    return fetchWithAuth(`/counselor/students-at-risk?${params}`);
  },

  getStudentDetails: async (userId) => {
    return fetchWithAuth(`/counselor/student/${userId}`);
  },

  logIntervention: async (interventionData) => {
    return fetchWithAuth('/counselor/intervention', {
      method: 'POST',
      body: JSON.stringify(interventionData)
    });
  },

  scheduleSession: async (sessionData) => {
    return fetchWithAuth('/counselor/session', {
      method: 'POST',
      body: JSON.stringify(sessionData)
    });
  },

  sendMessage: async (userId, message) => {
    return fetchWithAuth('/counselor/message', {
      method: 'POST',
      body: JSON.stringify({ userId, message })
    });
  },

  exportReport: async (cohortId, format = 'pdf') => {
    return fetchWithAuth(`/counselor/export/${cohortId}?format=${format}`);
  }
};

// ==================== Analytics ====================

export const analytics = {
  trackEvent: async (eventName, eventData) => {
    return fetchWithAuth('/analytics/event', {
      method: 'POST',
      body: JSON.stringify({ eventName, eventData, timestamp: Date.now() })
    });
  },

  getCareerTrends: async (timeRange = '3months') => {
    return fetchWithAuth(`/analytics/career-trends?range=${timeRange}`);
  },

  getPopularCareers: async (limit = 10) => {
    return fetchWithAuth(`/analytics/popular-careers?limit=${limit}`);
  }
};

// ==================== Helper Functions ====================

/**
 * Handle file uploads (for profile pictures, documents, etc.)
 */
export const uploadFile = async (file, type = 'profile') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);

  const token = localStorage.getItem('authToken');

  try {
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      headers: {
        ...(token && { 'Authorization': `Bearer ${token}` })
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    return await response.json();
  } catch (error) {
    console.error('Upload Error:', error);
    throw error;
  }
};

/**
 * Batch API calls
 */
export const batchRequest = async (requests) => {
  try {
    const promises = requests.map(req => 
      fetchWithAuth(req.url, req.options)
    );
    return await Promise.all(promises);
  } catch (error) {
    console.error('Batch Request Error:', error);
    throw error;
  }
};

export default {
  auth,
  onboarding,
  assessments,
  careers,
  courses,
  students,
  counselor,
  analytics,
  uploadFile,
  batchRequest
};
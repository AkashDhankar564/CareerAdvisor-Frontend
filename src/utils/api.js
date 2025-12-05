// utils/api.js
const API_BASE_URL = process.env.REACT_APP_API_URL;

export const api = {
  submitAnswers: async (answers) => {
    const response = await fetch(`${API_BASE_URL}/onboarding`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(answers)
    });
    return response.json();
  },

  getCareerMatches: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/careers/match/${userId}`);
    return response.json();
  },

  getCohortAnalytics: async (cohortId) => {
    const response = await fetch(`${API_BASE_URL}/counselor/analytics/${cohortId}`);
    return response.json();
  },

  getStudentsAtRisk: async () => {
    const response = await fetch(`${API_BASE_URL}/counselor/at-risk`);
    return response.json();
  }
};
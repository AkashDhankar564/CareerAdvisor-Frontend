// src/utils/matchingAlgorithm.js

/**
 * Main function to calculate career match score
 * @param {Object} userProfile - User's profile from onboarding
 * @param {Object} career - Career object from database
 * @returns {number} Match score (0-100)
 */
export const calculateCareerMatch = (userProfile, career) => {
  const weights = {
    interests: 0.35,
    skills: 0.30,
    academic: 0.20,
    preferences: 0.15
  };

  let totalScore = 0;

  // Interest matching
  const interestMatch = calculateInterestMatch(userProfile.interests, career.interests);
  totalScore += interestMatch * weights.interests;

  // Skills matching
  const skillMatch = calculateSkillMatch(userProfile.skills, career.requiredSkills);
  totalScore += skillMatch * weights.skills;

  // Academic fit
  const academicMatch = calculateAcademicMatch(userProfile.subjects, career.subjects);
  totalScore += academicMatch * weights.academic;

  // Preferences
  const preferenceMatch = calculatePreferenceMatch(userProfile.preferences, career.workEnvironment);
  totalScore += preferenceMatch * weights.preferences;

  return Math.round(totalScore * 100);
};

/**
 * Calculate interest match score
 */
const calculateInterestMatch = (userInterests, careerInterests) => {
  if (!userInterests || !careerInterests || userInterests.length === 0) return 0;

  const matches = userInterests.filter(interest => 
    careerInterests.includes(interest)
  ).length;

  return matches / careerInterests.length;
};

/**
 * Calculate skill match score with weighted importance
 */
const calculateSkillMatch = (userSkills, requiredSkills) => {
  if (!userSkills || !requiredSkills || requiredSkills.length === 0) return 0;

  const skillWeights = {
    'essential': 1.0,
    'important': 0.7,
    'good-to-have': 0.4
  };

  let totalWeight = 0;
  let matchedWeight = 0;

  requiredSkills.forEach(skill => {
    const weight = skillWeights[skill.level] || 0.5;
    totalWeight += weight;

    const hasSkill = userSkills.some(userSkill => 
      userSkill.toLowerCase().includes(skill.name.toLowerCase()) ||
      skill.name.toLowerCase().includes(userSkill.toLowerCase())
    );

    if (hasSkill) {
      matchedWeight += weight;
    }
  });

  return totalWeight > 0 ? matchedWeight / totalWeight : 0;
};

/**
 * Calculate academic subject match
 */
const calculateAcademicMatch = (userSubjects, careerSubjects) => {
  if (!userSubjects || !careerSubjects || careerSubjects.length === 0) return 0;

  const matches = userSubjects.filter(subject => 
    careerSubjects.includes(subject)
  ).length;

  return matches / careerSubjects.length;
};

/**
 * Calculate work environment preference match
 */
const calculatePreferenceMatch = (userPreferences, careerEnvironment) => {
  if (!userPreferences || !careerEnvironment) return 0.5; // Default neutral score

  let score = 0;
  let factors = 0;

  // Match work environment type
  if (userPreferences.environment === careerEnvironment.type) {
    score += 1;
  }
  factors += 1;

  // Match work style
  if (userPreferences.workStyle) {
    if (userPreferences.workStyle === 'collaborative' && careerEnvironment.teamSize.includes('teams')) {
      score += 1;
    } else if (userPreferences.workStyle === 'independent' && careerEnvironment.teamSize.includes('Small')) {
      score += 0.7;
    } else if (userPreferences.workStyle === 'flexible') {
      score += 0.8;
    }
    factors += 1;
  }

  return factors > 0 ? score / factors : 0.5;
};

/**
 * Identify skill gaps for a career
 */
export const identifySkillGaps = (userSkills, requiredSkills) => {
  const gaps = [];

  requiredSkills.forEach(skill => {
    const hasSkill = userSkills.some(userSkill => 
      userSkill.toLowerCase().includes(skill.name.toLowerCase()) ||
      skill.name.toLowerCase().includes(userSkill.toLowerCase())
    );

    if (!hasSkill) {
      gaps.push({
        name: skill.name,
        level: skill.level,
        category: skill.category
      });
    }
  });

  return gaps;
};

/**
 * Parse user answers into a profile
 */
export const parseUserProfile = (answers) => {
  const profile = {
    interests: [],
    skills: [],
    subjects: [],
    preferences: {},
    technicalLevel: 0
  };

  Object.entries(answers).forEach(([questionId, answer]) => {
    // This is simplified - you'd match against actual question data
    if (questionId.includes('interest')) {
      if (Array.isArray(answer)) {
        profile.interests.push(...answer);
      } else {
        profile.interests.push(answer);
      }
    } else if (questionId.includes('skill')) {
      if (Array.isArray(answer)) {
        profile.skills.push(...answer);
      } else if (typeof answer === 'number') {
        profile.technicalLevel = answer;
      } else {
        profile.skills.push(answer);
      }
    } else if (questionId.includes('academic')) {
      if (Array.isArray(answer)) {
        profile.subjects.push(...answer);
      }
    } else if (questionId.includes('preference') || questionId.includes('environment')) {
      profile.preferences = { ...profile.preferences, ...answer };
    }
  });

  return profile;
};

/**
 * Rank careers based on match scores
 */
export const rankCareers = (careers, userProfile, limit = 10) => {
  const rankedCareers = careers.map(career => ({
    ...career,
    matchScore: calculateCareerMatch(userProfile, career),
    skillGaps: identifySkillGaps(userProfile.skills, career.requiredSkills)
  }));

  // Sort by match score descending
  rankedCareers.sort((a, b) => b.matchScore - a.matchScore);

  return limit ? rankedCareers.slice(0, limit) : rankedCareers;
};

/**
 * Get matched skills for display
 */
export const getMatchedSkills = (userSkills, requiredSkills) => {
  const matched = [];

  requiredSkills.forEach(skill => {
    const hasSkill = userSkills.some(userSkill => 
      userSkill.toLowerCase().includes(skill.name.toLowerCase()) ||
      skill.name.toLowerCase().includes(userSkill.toLowerCase())
    );

    if (hasSkill) {
      matched.push(skill.name);
    }
  });

  return matched;
};

/**
 * Calculate profile completion percentage
 */
export const calculateProfileCompletion = (userProfile) => {
  const sections = {
    interests: userProfile.interests?.length > 0,
    skills: userProfile.skills?.length > 0,
    subjects: userProfile.subjects?.length > 0,
    preferences: Object.keys(userProfile.preferences || {}).length > 0,
    assessments: userProfile.assessments?.length > 0
  };

  const completed = Object.values(sections).filter(Boolean).length;
  const total = Object.keys(sections).length;

  return Math.round((completed / total) * 100);
};
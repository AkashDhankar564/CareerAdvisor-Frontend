export const calculateCareerMatch = (userProfile, career) => {
  let score = 0;
  let weights = {
    interests: 0.35,
    skills: 0.30,
    academic: 0.20,
    preferences: 0.15
  };

  const interestMatch = calculateInterestMatch(userProfile.interests, career.interests);
  score += interestMatch * weights.interests;

  const skillMatch = calculateSkillMatch(userProfile.skills, career.requiredSkills);
  score += skillMatch * weights.skills;

  const academicMatch = calculateAcademicMatch(userProfile.subjects, career.academicRequirements);
  score += academicMatch * weights.academic;

  const preferenceMatch = calculatePreferenceMatch(userProfile.preferences, career.workEnvironment);
  score += preferenceMatch * weights.preferences;

  return Math.round(score * 100);
};
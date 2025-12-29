// src/hooks/useCareerMatching.js

import { useState, useEffect, useCallback } from 'react';
import { careers as careersAPI } from '../utils/api';
import { calculateCareerMatch, rankCareers, identifySkillGaps } from '../utils/matchingAlgorithms';
import { careers as careersData } from '../data/careers';

/**
 * Hook for managing career matching functionality
 */
export const useCareerMatching = (userId, userProfile) => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [topMatches, setTopMatches] = useState([]);

  /**
   * Fetch and rank careers based on user profile
   */
  const fetchCareerMatches = useCallback(async () => {
    if (!userProfile) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch careers from API or use local data
      let careersList;
      
      if (userId) {
        // Fetch from API if userId is provided
        const response = await careersAPI.getMatches(userId);
        careersList = response.careers;
      } else {
        // Use local data for demo/offline mode
        careersList = careersData;
      }

      // Rank careers based on user profile
      const rankedCareers = rankCareers(careersList, userProfile);
      
      setCareers(rankedCareers);
      setTopMatches(rankedCareers.slice(0, 5));
    } catch (err) {
      console.error('Error fetching career matches:', err);
      setError(err.message);
      
      // Fallback to local data on error
      const rankedCareers = rankCareers(careersData, userProfile);
      setCareers(rankedCareers);
      setTopMatches(rankedCareers.slice(0, 5));
    } finally {
      setLoading(false);
    }
  }, [userId, userProfile]);

  /**
   * Recalculate matches when profile changes
   */
  useEffect(() => {
    fetchCareerMatches();
  }, [fetchCareerMatches]);

  /**
   * Get detailed career information
   */
  const getCareerDetails = useCallback(async (careerId) => {
    try {
      const career = careers.find(c => c.id === careerId);
      
      if (career) {
        return career;
      }

      // Fetch from API if not in local state
      const response = await careersAPI.getById(careerId);
      return response.career;
    } catch (err) {
      console.error('Error fetching career details:', err);
      throw err;
    }
  }, [careers]);

  /**
   * Calculate match score for a specific career
   */
  const calculateMatch = useCallback((career) => {
    if (!userProfile) return 0;
    return calculateCareerMatch(userProfile, career);
  }, [userProfile]);

  /**
   * Get skill gaps for a career
   */
  const getSkillGaps = useCallback((career) => {
    if (!userProfile) return [];
    return identifySkillGaps(userProfile.skills, career.requiredSkills);
  }, [userProfile]);

  /**
   * Filter careers by category
   */
  const filterByCategory = useCallback((category) => {
    if (!category || category === 'all') {
      return careers;
    }
    return careers.filter(career => 
      career.category.toLowerCase() === category.toLowerCase()
    );
  }, [careers]);

  /**
   * Filter careers by minimum match score
   */
  const filterByMinScore = useCallback((minScore) => {
    return careers.filter(career => career.matchScore >= minScore);
  }, [careers]);

  /**
   * Search careers by keyword
   */
  const searchCareers = useCallback((keyword) => {
    if (!keyword) return careers;
    
    const lowerKeyword = keyword.toLowerCase();
    return careers.filter(career =>
      career.title.toLowerCase().includes(lowerKeyword) ||
      career.description.toLowerCase().includes(lowerKeyword) ||
      career.category.toLowerCase().includes(lowerKeyword)
    );
  }, [careers]);

  /**
   * Save a career to favorites
   */
  const saveCareer = useCallback(async (careerId) => {
    try {
      await careersAPI.saveCareer(userId, careerId);
      return true;
    } catch (err) {
      console.error('Error saving career:', err);
      throw err;
    }
  }, [userId]);

  /**
   * Unsave a career from favorites
   */
  const unsaveCareer = useCallback(async (careerId) => {
    try {
      await careersAPI.unsaveCareer(userId, careerId);
      return true;
    } catch (err) {
      console.error('Error unsaving career:', err);
      throw err;
    }
  }, [userId]);

  return {
    careers,
    topMatches,
    loading,
    error,
    getCareerDetails,
    calculateMatch,
    getSkillGaps,
    filterByCategory,
    filterByMinScore,
    searchCareers,
    saveCareer,
    unsaveCareer,
    refetch: fetchCareerMatches
  };
};

export default useCareerMatching;
// src/hooks/useAnalytics.js

import { useState, useEffect, useCallback } from 'react';
import { counselor, analytics } from '../utils/api';

/**
 * Hook for counselor analytics and cohort management
 */
export const useAnalytics = (cohortId = null) => {
  const [cohortData, setCohortData] = useState(null);
  const [studentsAtRisk, setStudentsAtRisk] = useState([]);
  const [careerTrends, setCareerTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch cohort analytics
   */
  const fetchCohortAnalytics = useCallback(async () => {
    if (!cohortId) return;

    setLoading(true);
    setError(null);

    try {
      const data = await counselor.getCohortAnalytics(cohortId);
      setCohortData(data);
    } catch (err) {
      console.error('Error fetching cohort analytics:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [cohortId]);

  /**
   * Fetch students at risk
   */
  const fetchStudentsAtRisk = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);

    try {
      const data = await counselor.getStudentsAtRisk(filters);
      setStudentsAtRisk(data.students || []);
    } catch (err) {
      console.error('Error fetching students at risk:', err);
      setError(err.message);
      
      // Mock data for development
      setStudentsAtRisk([
        {
          id: 1,
          name: 'Sarah Johnson',
          email: 'sarah.j@college.edu',
          cohort: '2024 Spring',
          issue: 'No activity for 14 days',
          matchScore: 45,
          completionRate: 30,
          lastActive: '14 days ago',
          priority: 'high'
        },
        {
          id: 2,
          name: 'Michael Chen',
          email: 'mchen@college.edu',
          cohort: '2024 Spring',
          issue: 'Low career match scores',
          matchScore: 52,
          completionRate: 60,
          lastActive: '2 days ago',
          priority: 'medium'
        }
      ]);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch career trends
   */
  const fetchCareerTrends = useCallback(async (timeRange = '3months') => {
    try {
      const data = await analytics.getCareerTrends(timeRange);
      setCareerTrends(data.trends || []);
    } catch (err) {
      console.error('Error fetching career trends:', err);
      
      // Mock data
      setCareerTrends([
        { name: 'Jan', Technology: 45, Healthcare: 25, Business: 20, Creative: 10 },
        { name: 'Feb', Technology: 52, Healthcare: 28, Business: 18, Creative: 12 },
        { name: 'Mar', Technology: 58, Healthcare: 30, Business: 22, Creative: 15 },
        { name: 'Apr', Technology: 65, Healthcare: 32, Business: 25, Creative: 18 }
      ]);
    }
  }, []);

  /**
   * Log an intervention
   */
  const logIntervention = useCallback(async (interventionData) => {
    try {
      await counselor.logIntervention(interventionData);
      
      // Refresh students at risk list
      fetchStudentsAtRisk();
      
      return true;
    } catch (err) {
      console.error('Error logging intervention:', err);
      throw err;
    }
  }, [fetchStudentsAtRisk]);

  /**
   * Schedule a counseling session
   */
  const scheduleSession = useCallback(async (sessionData) => {
    try {
      const response = await counselor.scheduleSession(sessionData);
      return response;
    } catch (err) {
      console.error('Error scheduling session:', err);
      throw err;
    }
  }, []);

  /**
   * Send message to student
   */
  const sendMessage = useCallback(async (userId, message) => {
    try {
      await counselor.sendMessage(userId, message);
      return true;
    } catch (err) {
      console.error('Error sending message:', err);
      throw err;
    }
  }, []);

  /**
   * Export cohort report
   */
  const exportReport = useCallback(async (format = 'pdf') => {
    try {
      const response = await counselor.exportReport(cohortId, format);
      
      // Trigger download
      const blob = new Blob([response.data], { 
        type: format === 'pdf' ? 'application/pdf' : 'text/csv' 
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `cohort-report-${cohortId}.${format}`;
      link.click();
      
      return true;
    } catch (err) {
      console.error('Error exporting report:', err);
      throw err;
    }
  }, [cohortId]);

  /**
   * Calculate cohort statistics
   */
  const calculateCohortStats = useCallback(() => {
    if (!cohortData) return null;

    return {
      totalStudents: cohortData.students?.length || 0,
      averageMatchScore: cohortData.averageMatchScore || 0,
      atRiskCount: studentsAtRisk.length,
      completionRate: cohortData.completionRate || 0,
      activeStudents: cohortData.activeStudents || 0
    };
  }, [cohortData, studentsAtRisk]);

  /**
   * Get student details
   */
  const getStudentDetails = useCallback(async (userId) => {
    try {
      const response = await counselor.getStudentDetails(userId);
      return response.student;
    } catch (err) {
      console.error('Error fetching student details:', err);
      throw err;
    }
  }, []);

  /**
   * Filter students by priority
   */
  const filterByPriority = useCallback((priority) => {
    if (!priority || priority === 'all') {
      return studentsAtRisk;
    }
    return studentsAtRisk.filter(student => student.priority === priority);
  }, [studentsAtRisk]);

  /**
   * Search students
   */
  const searchStudents = useCallback((query) => {
    if (!query) return studentsAtRisk;
    
    const lowerQuery = query.toLowerCase();
    return studentsAtRisk.filter(student =>
      student.name.toLowerCase().includes(lowerQuery) ||
      student.email.toLowerCase().includes(lowerQuery) ||
      student.cohort.toLowerCase().includes(lowerQuery)
    );
  }, [studentsAtRisk]);

  // Initial data fetch
  useEffect(() => {
    if (cohortId) {
      fetchCohortAnalytics();
    }
    fetchStudentsAtRisk();
    fetchCareerTrends();
  }, [cohortId, fetchCohortAnalytics, fetchStudentsAtRisk, fetchCareerTrends]);

  return {
    cohortData,
    studentsAtRisk,
    careerTrends,
    loading,
    error,
    cohortStats: calculateCohortStats(),
    logIntervention,
    scheduleSession,
    sendMessage,
    exportReport,
    getStudentDetails,
    filterByPriority,
    searchStudents,
    refetch: () => {
      fetchCohortAnalytics();
      fetchStudentsAtRisk();
      fetchCareerTrends();
    }
  };
};

export default useAnalytics;
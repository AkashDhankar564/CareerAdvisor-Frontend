import React, { useState } from 'react';
import { Download, Calendar, Search, Filter, Users } from 'lucide-react';
import { Header } from '../components/shared/Header';
import { StatCard } from '../components/shared/Card';
import { StudentCard } from '../components/counselor/StudentCard';
import { AnalyticsChart } from '../components/counselor/AnalyticsChart';
import { useAnalytics } from '../hooks/useAnalytics';

export const CounselorDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCohort, setSelectedCohort] = useState('all');
  
  const { studentsAtRisk, careerTrends, cohortStats, loading } = useAnalytics();

  const filteredStudents = studentsAtRisk.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={{ name: 'Dr. Smith', role: 'counselor' }} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Counselor Dashboard</h1>
            <p className="text-gray-600">Monitor student progress and provide targeted support</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition">
              <Download className="w-5 h-5" />
              Export Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              <Calendar className="w-5 h-5" />
              Schedule Session
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            label="Total Students"
            value={cohortStats?.totalStudents || '0'}
            change="+12%"
            trend="up"
            icon={Users}
          />
          {/* Add more stat cards */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <AnalyticsChart
            type="line"
            data={careerTrends}
            dataKeys={['Technology', 'Healthcare', 'Business', 'Creative']}
            colors={['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6']}
            title="Career Interest Trends"
          />
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Students Requiring Attention</h3>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <select
                value={selectedCohort}
                onChange={(e) => setSelectedCohort(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All Cohorts</option>
                <option value="2024-spring">2024 Spring</option>
                <option value="2024-fall">2024 Fall</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="p-6 text-center">Loading students...</div>
          ) : (
            <div>
              {filteredStudents.map(student => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onContact={() => console.log('Contact', student.id)}
                  onViewProfile={() => navigate(`/counselor/student/${student.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
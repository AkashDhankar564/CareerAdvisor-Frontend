// src/components/dashboard/ProfileStats.jsx

import React from 'react';
import { Briefcase, Award, BookOpen, Target, TrendingUp } from 'lucide-react';

export const ProfileStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Careers Matched',
      value: stats?.careersMatched || 0,
      icon: Briefcase,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      label: 'Skills Assessed',
      value: stats?.skillsAssessed || 0,
      icon: Award,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      label: 'Courses Saved',
      value: stats?.coursesSaved || 0,
      icon: BookOpen,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      label: 'Profile Completion',
      value: `${stats?.profileCompletion || 0}%`,
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      showProgress: true,
      progress: stats?.profileCompletion || 0
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-gray-900 text-lg">Your Profile</h3>
        <TrendingUp className="w-5 h-5 text-blue-600" />
      </div>
      
      <div className="space-y-5">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${item.bgColor} group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </div>
                  <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                </div>
                <span className="font-bold text-gray-900 text-lg">{item.value}</span>
              </div>
              
              {item.showProgress && (
                <div className="w-full bg-gray-200 rounded-full h-2 ml-11">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      item.progress >= 80 ? 'bg-green-600' :
                      item.progress >= 50 ? 'bg-blue-600' :
                      'bg-orange-600'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {stats?.lastActivity && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="text-xs text-gray-500 mb-1">Last Activity</div>
          <div className="text-sm font-medium text-gray-700">{stats.lastActivity}</div>
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-gray-200">
        <button className="w-full bg-blue-50 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-100 transition font-semibold text-sm">
          View Full Profile
        </button>
      </div>
    </div>
  );
};

export default ProfileStats;
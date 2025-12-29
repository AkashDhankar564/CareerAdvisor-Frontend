// src/components/career/CareerPath.jsx

import React, { useState } from 'react';
import { Briefcase, TrendingUp, Calendar, DollarSign, Target, ChevronDown, ChevronUp } from 'lucide-react';

export const CareerPath = ({ roles }) => {
  const [expandedRole, setExpandedRole] = useState(null);

  const toggleRole = (index) => {
    setExpandedRole(expandedRole === index ? null : index);
  };

  const getYearsFromExperience = (experience) => {
    const match = experience.match(/(\d+)/);
    return match ? parseInt(match[0]) : 0;
  };

  const getSalaryColor = (salary) => {
    const numericSalary = parseInt(salary.replace(/[^0-9]/g, ''));
    if (numericSalary >= 150) return 'text-green-600';
    if (numericSalary >= 100) return 'text-blue-600';
    if (numericSalary >= 70) return 'text-orange-600';
    return 'text-gray-600';
  };

  const roleDetails = {
    responsibilities: [
      'Write clean, maintainable code',
      'Collaborate with cross-functional teams',
      'Participate in code reviews',
      'Debug and troubleshoot issues'
    ],
    skills: ['Programming', 'Problem Solving', 'Communication', 'Team Collaboration'],
    growth: 'Typical advancement to next level takes 2-3 years with strong performance'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          <Briefcase className="w-6 h-6 text-blue-600" />
          Career Path & Progression
        </h2>
        <p className="text-sm text-gray-600">
          Your potential career journey from entry to leadership roles
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        {roles?.map((role, index) => {
          const isLast = index === roles.length - 1;
          const isExpanded = expandedRole === index;
          const years = getYearsFromExperience(role.experience);

          return (
            <div key={index} className="relative">
              {/* Connecting Line */}
              {!isLast && (
                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-blue-200" />
              )}

              {/* Role Card */}
              <div 
                className={`relative pl-16 transition-all ${
                  isExpanded ? 'mb-4' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-1 flex flex-col items-center gap-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white shadow-md ${
                    index === 0 ? 'bg-green-600' :
                    index === 1 ? 'bg-blue-600' :
                    index === 2 ? 'bg-purple-600' :
                    'bg-orange-600'
                  }`}>
                    {index + 1}
                  </div>
                  {years > 0 && (
                    <div className="text-xs text-gray-500 font-medium">
                      {years}+ yr{years !== 1 ? 's' : ''}
                    </div>
                  )}
                </div>

                {/* Role Content */}
                <div 
                  className={`bg-gray-50 rounded-lg p-5 border-2 transition-all cursor-pointer ${
                    isExpanded 
                      ? 'border-blue-400 shadow-md' 
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => toggleRole(index)}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
                        {role.title}
                        {index === 0 && (
                          <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                            Entry Level
                          </span>
                        )}
                        {index === roles.length - 1 && (
                          <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
                            Senior
                          </span>
                        )}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {role.experience}
                        </span>
                        {role.averageAge && (
                          <span>Avg. age: {role.averageAge}</span>
                        )}
                      </div>
                    </div>

                    {/* Salary */}
                    <div className="text-right flex-shrink-0">
                      <div className="flex items-center gap-1 justify-end mb-1">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <span className={`font-bold text-lg ${getSalaryColor(role.salary)}`}>
                          {role.salary}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">per year</div>
                    </div>
                  </div>

                  {/* Description */}
                  {role.description && (
                    <p className="text-sm text-gray-700 mb-3">
                      {role.description}
                    </p>
                  )}

                  {/* Quick Stats */}
                  <div className="flex items-center gap-4 text-xs">
                    {role.openings && (
                      <div className="flex items-center gap-1 text-green-600">
                        <Target className="w-3.5 h-3.5" />
                        <span>{role.openings} openings</span>
                      </div>
                    )}
                    {role.demandGrowth && (
                      <div className="flex items-center gap-1 text-blue-600">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>{role.demandGrowth}% growth</span>
                      </div>
                    )}
                  </div>

                  {/* Expand/Collapse Button */}
                  <button 
                    className="mt-3 text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
                  >
                    {isExpanded ? (
                      <>
                        Show less <ChevronUp className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Show more details <ChevronDown className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
                      {/* Responsibilities */}
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-2">
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-1">
                          {(role.responsibilities || roleDetails.responsibilities).map((resp, idx) => (
                            <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                              <span className="text-blue-600 mt-1">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Required Skills */}
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-2">
                          Key Skills
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(role.skills || roleDetails.skills).map((skill, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Growth Info */}
                      {(role.growth || roleDetails.growth) && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-start gap-2">
                            <TrendingUp className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-medium text-blue-900 mb-1">
                                Career Growth
                              </p>
                              <p className="text-xs text-blue-700">
                                {role.growth || roleDetails.growth}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">
                Career Growth Timeline
              </h4>
              <p className="text-xs text-gray-700">
                From entry-level to senior positions, this career path typically takes{' '}
                {getYearsFromExperience(roles[roles.length - 1]?.experience || '8+')}+ years.
                Advancement depends on performance, continuous learning, and leadership development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerPath;
// src/components/dashboard/CareerCard.jsx

import React from 'react';
import { Star, BookOpen, Briefcase, ChevronRight, TrendingUp, DollarSign } from 'lucide-react';

export const CareerCard = ({ career, rank, onViewCourses, onViewDetails }) => {
  const getRankBadge = (rank) => {
    if (rank === 1) {
      return (
        <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg bg-yellow-100 text-yellow-700">
          <Star className="w-6 h-6 fill-current" />
        </div>
      );
    }
    if (rank === 2) {
      return (
        <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg bg-gray-100 text-gray-700">
          #{rank}
        </div>
      );
    }
    if (rank === 3) {
      return (
        <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg bg-orange-100 text-orange-700">
          #{rank}
        </div>
      );
    }
    return (
      <div className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg bg-blue-100 text-blue-700">
        #{rank}
      </div>
    );
  };

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-gray-600';
  };

  const getGrowthColor = (rate) => {
    if (rate > 25) return 'text-green-600';
    if (rate > 15) return 'text-blue-600';
    return 'text-gray-600';
  };

  return (
    <div className="p-6 hover:bg-gray-50 transition cursor-pointer border-b border-gray-200 last:border-b-0">
      <div className="flex items-start gap-4">
        {/* Rank Badge */}
        <div className="flex-shrink-0">
          {getRankBadge(rank)}
        </div>

        <div className="flex-1 min-w-0">
          {/* Title and Match Score */}
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1">
              <h4 className="text-lg font-semibold text-gray-900 mb-1">{career.title}</h4>
              <p className="text-sm text-gray-600 line-clamp-2">{career.description}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className={`text-2xl font-bold ${getMatchScoreColor(career.matchScore)}`}>
                {career.matchScore}%
              </div>
              <div className="text-xs text-gray-500">Match</div>
            </div>
          </div>

          {/* Salary and Growth */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-gray-400" />
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Salary Range</div>
                <div className="text-sm font-semibold text-gray-900">
                  ${career.salaryRange?.entry?.toLocaleString() || 'N/A'} - ${career.salaryRange?.senior?.toLocaleString() || 'N/A'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-gray-400" />
              <div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Growth Outlook</div>
                <div className={`text-sm font-semibold ${getGrowthColor(career.growth?.rate || 0)}`}>
                  {career.growth?.outlook || 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Matched Skills */}
          {career.matchedSkills && career.matchedSkills.length > 0 && (
            <div className="mb-4">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-medium">
                Matched Skills
              </div>
              <div className="flex flex-wrap gap-2">
                {career.matchedSkills.slice(0, 4).map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
                {career.matchedSkills.length > 4 && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                    +{career.matchedSkills.length - 4} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Skill Gaps */}
          {career.skillGaps && career.skillGaps.length > 0 && (
            <div className="mb-4">
              <div className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-medium">
                Skills to Develop
              </div>
              <div className="flex flex-wrap gap-2">
                {career.skillGaps.slice(0, 3).map((skill, index) => (
                  <span 
                    key={index} 
                    className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full font-medium"
                  >
                    {skill.name || skill}
                  </span>
                ))}
                {career.skillGaps.length > 3 && (
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full font-medium">
                    +{career.skillGaps.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewCourses && onViewCourses(career);
              }}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
            >
              <BookOpen className="w-4 h-4" />
              See Courses
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails && onViewDetails(career);
              }}
              className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              View Details
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerCard;
// src/components/career/CourseCard.jsx

import React, { useState } from 'react';
import { ExternalLink, Star, Clock, Users, BookOpen, Heart, Award } from 'lucide-react';

export const CourseCard = ({ course, onEnroll, onSave, isSaved = false }) => {
  const [saved, setSaved] = useState(isSaved);
  const [imageError, setImageError] = useState(false);

  const handleSave = (e) => {
    e.stopPropagation();
    setSaved(!saved);
    if (onSave) {
      onSave(course, !saved);
    }
  };

  const handleEnroll = (e) => {
    e.stopPropagation();
    if (onEnroll) {
      onEnroll(course);
    }
  };

  const getLevelColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'beginner':
        return 'bg-green-100 text-green-700';
      case 'intermediate':
        return 'bg-blue-100 text-blue-700';
      case 'advanced':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const formatPrice = () => {
    if (course.price === 0) return 'Free';
    if (course.priceType === 'monthly') return `$${course.price}/mo`;
    return `$${course.price}`;
  };

  const formatStudents = (count) => {
    if (!count) return 'N/A';
    if (count >= 1000) {
      return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k`;
    }
    return count;
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 hover:shadow-md transition-all group cursor-pointer">
      {course.imageUrl && !imageError && (
        <div className="relative h-40 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden">
          <img
            src={course.imageUrl}
            alt={course.title}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
          <div className="absolute top-2 right-2">
            <button
              onClick={handleSave}
              className={`p-2 rounded-full backdrop-blur-sm transition-all ${
                saved 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/90 text-gray-700 hover:bg-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      )}

      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
              {course.title}
            </h3>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <span className="font-medium">{course.provider}</span>
              {course.duration && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div className={`font-bold ${course.price === 0 ? 'text-green-600' : 'text-gray-900'}`}>
              {formatPrice()}
            </div>
            {course.students && (
              <div className="text-xs text-gray-500 flex items-center gap-1 justify-end mt-1">
                <Users className="w-3 h-3" />
                {formatStudents(course.students)}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 mb-3">
          {course.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-current text-yellow-500" />
              <span className="text-sm font-semibold text-gray-900">{course.rating}</span>
              <span className="text-xs text-gray-500">
                ({course.reviews ? `${formatStudents(course.reviews)} reviews` : 'rating'})
              </span>
            </div>
          )}
          
          {course.level && (
            <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(course.level)}`}>
              {course.level}
            </span>
          )}
          
          {course.certified && (
            <Award className="w-4 h-4 text-blue-600" title="Certification available" />
          )}
        </div>

        {course.skills && course.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {course.skills.slice(0, 4).map((skill, index) => (
              <span 
                key={index} 
                className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded font-medium border border-blue-100"
              >
                {skill}
              </span>
            ))}
            {course.skills.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded font-medium">
                +{course.skills.length - 4} more
              </span>
            )}
          </div>
        )}

        {course.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {course.description}
          </p>
        )}

        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-200 text-xs text-gray-600">
          {course.lessons && (
            <div className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{course.lessons} lessons</span>
            </div>
          )}
          {course.completionRate && (
            <div className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>{course.completionRate}% completion</span>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleEnroll}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
          >
            View Course
            <ExternalLink className="w-4 h-4" />
          </button>
          
          {!course.imageUrl && (
            <button
              onClick={handleSave}
              className={`p-2 rounded-lg border-2 transition-all ${
                saved 
                  ? 'border-red-500 bg-red-50 text-red-600' 
                  : 'border-gray-300 text-gray-600 hover:border-red-500 hover:bg-red-50 hover:text-red-600'
              }`}
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>

        {course.lastUpdated && (
          <div className="mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500">
            Updated {course.lastUpdated}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
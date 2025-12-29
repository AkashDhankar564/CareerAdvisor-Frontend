// src/components/dashboard/NextSteps.jsx

import React, { useState } from 'react';
import { CheckCircle2, Circle, ChevronRight, Lightbulb, Target, BookOpen, Users, Calendar, Star } from 'lucide-react';

export const NextSteps = ({ steps, onStepComplete, onStepClick }) => {
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const handleToggleStep = (stepId) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(stepId)) {
      newCompleted.delete(stepId);
    } else {
      newCompleted.add(stepId);
    }
    setCompletedSteps(newCompleted);
    if (onStepComplete) {
      onStepComplete(stepId, !completedSteps.has(stepId));
    }
  };

  const defaultSteps = [
    {
      id: 1,
      title: 'Complete Your Skills Assessment',
      description: 'Take quick assessments to validate your skills and improve career matching',
      icon: Target,
      color: 'blue',
      priority: 'high',
      estimatedTime: '15 min'
    },
    {
      id: 2,
      title: 'Explore Your Top Career Matches',
      description: 'Review your personalized career recommendations and learn about required skills',
      icon: Star,
      color: 'purple',
      priority: 'high',
      estimatedTime: '10 min'
    },
    {
      id: 3,
      title: 'Enroll in a Recommended Course',
      description: 'Start learning skills that will help you reach your career goals',
      icon: BookOpen,
      color: 'green',
      priority: 'medium',
      estimatedTime: '5 min'
    },
    {
      id: 4,
      title: 'Schedule a Counselor Session',
      description: 'Get personalized guidance from a career counselor',
      icon: Users,
      color: 'orange',
      priority: 'medium',
      estimatedTime: '30 min'
    },
    {
      id: 5,
      title: 'Set Your Career Goals',
      description: 'Define your short-term and long-term career objectives',
      icon: Calendar,
      color: 'pink',
      priority: 'low',
      estimatedTime: '10 min'
    }
  ];

  const stepsToDisplay = steps || defaultSteps;
  const completionRate = Math.round((completedSteps.size / stepsToDisplay.length) * 100);

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: 'bg-blue-100',
        text: 'text-blue-600',
        border: 'border-blue-300',
        hover: 'hover:bg-blue-50'
      },
      purple: {
        bg: 'bg-purple-100',
        text: 'text-purple-600',
        border: 'border-purple-300',
        hover: 'hover:bg-purple-50'
      },
      green: {
        bg: 'bg-green-100',
        text: 'text-green-600',
        border: 'border-green-300',
        hover: 'hover:bg-green-50'
      },
      orange: {
        bg: 'bg-orange-100',
        text: 'text-orange-600',
        border: 'border-orange-300',
        hover: 'hover:bg-orange-50'
      },
      pink: {
        bg: 'bg-pink-100',
        text: 'text-pink-600',
        border: 'border-pink-300',
        hover: 'hover:bg-pink-50'
      }
    };
    return colors[color] || colors.blue;
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      high: { text: 'High Priority', class: 'bg-red-100 text-red-700' },
      medium: { text: 'Medium', class: 'bg-yellow-100 text-yellow-700' },
      low: { text: 'Optional', class: 'bg-gray-100 text-gray-700' }
    };
    return badges[priority] || badges.medium;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-blue-600" />
            Your Next Steps
          </h3>
          <span className="text-sm font-semibold text-blue-600">
            {completedSteps.size}/{stepsToDisplay.length} Complete
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-gradient-to-r from-blue-600 to-purple-600 h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${completionRate}%` }}
          />
        </div>
        
        <p className="text-sm text-gray-600 mt-3">
          Follow these personalized recommendations to accelerate your career journey
        </p>
      </div>

      {/* Steps List */}
      <div className="space-y-3">
        {stepsToDisplay.map((step, index) => {
          const Icon = step.icon;
          const colors = getColorClasses(step.color);
          const isCompleted = completedSteps.has(step.id);
          const priorityBadge = getPriorityBadge(step.priority);

          return (
            <div
              key={step.id}
              className={`border-2 rounded-lg p-4 transition-all cursor-pointer ${
                isCompleted 
                  ? 'border-green-300 bg-green-50' 
                  : `${colors.border} ${colors.hover}`
              }`}
              onClick={() => onStepClick && onStepClick(step)}
            >
              <div className="flex items-start gap-4">
                {/* Checkbox */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleStep(step.id);
                  }}
                  className="flex-shrink-0 mt-1"
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600 fill-current" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400 hover:text-gray-600" />
                  )}
                </button>

                {/* Icon */}
                <div className={`flex-shrink-0 p-2.5 rounded-lg ${isCompleted ? 'bg-green-100' : colors.bg}`}>
                  <Icon className={`w-5 h-5 ${isCompleted ? 'text-green-600' : colors.text}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-1">
                    <h4 className={`font-semibold ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                      {step.title}
                    </h4>
                    <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  </div>
                  
                  <p className={`text-sm mb-3 ${isCompleted ? 'text-gray-500' : 'text-gray-600'}`}>
                    {step.description}
                  </p>

                  <div className="flex items-center gap-3 text-xs">
                    {step.priority && !isCompleted && (
                      <span className={`px-2 py-1 rounded-full font-medium ${priorityBadge.class}`}>
                        {priorityBadge.text}
                      </span>
                    )}
                    {step.estimatedTime && (
                      <span className="text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {step.estimatedTime}
                      </span>
                    )}
                    {isCompleted && (
                      <span className="text-green-600 font-medium">
                        ✓ Completed
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Motivation Message */}
      {completionRate === 100 && (
        <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg">
          <div className="flex items-start gap-3">
            <Star className="w-5 h-5 text-green-600 fill-current flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">
                Amazing Progress! 🎉
              </h4>
              <p className="text-xs text-gray-700">
                You've completed all recommended next steps. Keep up the momentum by exploring more careers and courses!
              </p>
            </div>
          </div>
        </div>
      )}

      {completionRate > 0 && completionRate < 100 && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-gray-900 text-sm mb-1">
                You're Making Great Progress!
              </h4>
              <p className="text-xs text-gray-700">
                {stepsToDisplay.length - completedSteps.size} {stepsToDisplay.length - completedSteps.size === 1 ? 'step' : 'steps'} remaining to complete your career action plan.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NextSteps;
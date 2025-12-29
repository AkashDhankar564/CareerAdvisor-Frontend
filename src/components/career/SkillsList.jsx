// src/components/career/SkillsList.jsx

import React, { useState } from 'react';
import { Award, TrendingUp, AlertCircle, CheckCircle, Target, Star, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

export const SkillsList = ({ skills, showAssessment = true, onTakeAssessment, onImproveSkill }) => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedSkills, setSelectedSkills] = useState(new Set());

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const toggleSkillSelection = (skillName) => {
    const newSelected = new Set(selectedSkills);
    if (newSelected.has(skillName)) {
      newSelected.delete(skillName);
    } else {
      newSelected.add(skillName);
    }
    setSelectedSkills(newSelected);
  };

  const defaultSkills = {
    matched: [
      { name: 'JavaScript', level: 'Advanced', proficiency: 85, verified: true },
      { name: 'React', level: 'Intermediate', proficiency: 70, verified: true },
      { name: 'Problem Solving', level: 'Advanced', proficiency: 80, verified: false },
      { name: 'Team Collaboration', level: 'Advanced', proficiency: 90, verified: false }
    ],
    developing: [
      { name: 'TypeScript', level: 'Beginner', proficiency: 40, inProgress: true, courses: 2 },
      { name: 'Node.js', level: 'Beginner', proficiency: 35, inProgress: false, courses: 5 },
      { name: 'System Design', level: 'Beginner', proficiency: 25, inProgress: false, courses: 3 }
    ],
    recommended: [
      { name: 'GraphQL', level: 'Beginner', proficiency: 0, demand: 'High', growth: '+45%' },
      { name: 'Docker', level: 'Beginner', proficiency: 0, demand: 'High', growth: '+38%' },
      { name: 'AWS', level: 'Beginner', proficiency: 0, demand: 'Very High', growth: '+52%' },
      { name: 'Testing', level: 'Beginner', proficiency: 0, demand: 'High', growth: '+30%' }
    ]
  };

  const skillsData = skills || defaultSkills;

  const getProficiencyColor = (proficiency) => {
    if (proficiency >= 80) return 'bg-green-600';
    if (proficiency >= 60) return 'bg-blue-600';
    if (proficiency >= 40) return 'bg-yellow-600';
    return 'bg-gray-400';
  };

  const getLevelBadge = (level) => {
    const badges = {
      'Beginner': { class: 'bg-green-100 text-green-700', icon: '🌱' },
      'Intermediate': { class: 'bg-blue-100 text-blue-700', icon: '📈' },
      'Advanced': { class: 'bg-purple-100 text-purple-700', icon: '⭐' },
      'Expert': { class: 'bg-orange-100 text-orange-700', icon: '🏆' }
    };
    return badges[level] || badges.Beginner;
  };

  const getDemandBadge = (demand) => {
    const badges = {
      'Very High': { class: 'bg-red-100 text-red-700', text: 'Very High Demand' },
      'High': { class: 'bg-orange-100 text-orange-700', text: 'High Demand' },
      'Medium': { class: 'bg-blue-100 text-blue-700', text: 'Medium Demand' },
      'Low': { class: 'bg-gray-100 text-gray-700', text: 'Low Demand' }
    };
    return badges[demand] || badges.Medium;
  };

  const renderSkillCard = (skill, category) => {
    const levelBadge = getLevelBadge(skill.level);
    const isSelected = selectedSkills.has(skill.name);

    return (
      <div
        key={skill.name}
        className={`border-2 rounded-lg p-4 transition-all ${
          isSelected ? 'border-blue-400 bg-blue-50' : 'border-gray-200 hover:border-blue-300'
        }`}
        onClick={() => toggleSkillSelection(skill.name)}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3 flex-1">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${
              category === 'matched' ? 'bg-green-100' :
              category === 'developing' ? 'bg-blue-100' :
              'bg-purple-100'
            }`}>
              {category === 'matched' ? '✓' :
               category === 'developing' ? '📚' : '🎯'}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-gray-900">{skill.name}</h4>
                {skill.verified && (
                  <CheckCircle className="w-4 h-4 text-green-600 fill-current" title="Verified" />
                )}
                {skill.inProgress && (
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                    In Progress
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`px-2 py-1 rounded text-xs font-medium ${levelBadge.class}`}>
                  {levelBadge.icon} {skill.level}
                </span>
                
                {skill.demand && (
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getDemandBadge(skill.demand).class}`}>
                    {getDemandBadge(skill.demand).text}
                  </span>
                )}
                
                {skill.growth && (
                  <span className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {skill.growth}
                  </span>
                )}
              </div>
            </div>
          </div>

          {typeof skill.proficiency === 'number' && (
            <div className="text-right flex-shrink-0 ml-3">
              <div className="text-2xl font-bold text-gray-900">{skill.proficiency}%</div>
              <div className="text-xs text-gray-500">Proficiency</div>
            </div>
          )}
        </div>

        {/* Proficiency Bar */}
        {typeof skill.proficiency === 'number' && skill.proficiency > 0 && (
          <div className="mb-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${getProficiencyColor(skill.proficiency)}`}
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="flex items-center justify-between text-xs text-gray-600">
          {skill.courses && (
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {skill.courses} {skill.courses === 1 ? 'course' : 'courses'} available
            </span>
          )}
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onImproveSkill && onImproveSkill(skill);
            }}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            {category === 'matched' ? 'Improve' : category === 'developing' ? 'Continue Learning' : 'Start Learning'}
          </button>
        </div>
      </div>
    );
  };

  const skillCategories = [
    {
      key: 'matched',
      title: 'Your Strengths',
      icon: Star,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: 'Skills you already have that match your career goals',
      skills: skillsData.matched || []
    },
    {
      key: 'developing',
      title: 'Skills in Development',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: 'Skills you\'re currently learning or improving',
      skills: skillsData.developing || []
    },
    {
      key: 'recommended',
      title: 'Recommended Skills',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      description: 'High-demand skills that will boost your career prospects',
      skills: skillsData.recommended || []
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Award className="w-6 h-6 text-blue-600" />
            Your Skills Profile
          </h2>
          {showAssessment && (
            <button
              onClick={onTakeAssessment}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-sm flex items-center gap-2"
            >
              <Target className="w-4 h-4" />
              Take Assessment
            </button>
          )}
        </div>
        <p className="text-sm text-gray-600">
          Track your skills, identify gaps, and discover learning opportunities
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600 mb-1">
            {skillsData.matched?.length || 0}
          </div>
          <div className="text-sm text-gray-700">Matched Skills</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {skillsData.developing?.length || 0}
          </div>
          <div className="text-sm text-gray-700">In Development</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <div className="text-2xl font-bold text-purple-600 mb-1">
            {skillsData.recommended?.length || 0}
          </div>
          <div className="text-sm text-gray-700">Recommended</div>
        </div>
      </div>

      {/* Skill Categories */}
      <div className="space-y-4">
        {skillCategories.map((category) => {
          const Icon = category.icon;
          const isExpanded = expandedCategory === category.key;
          const hasSkills = category.skills.length > 0;

          return (
            <div key={category.key} className="border border-gray-200 rounded-lg overflow-hidden">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category.key)}
                className="w-full bg-gray-50 hover:bg-gray-100 transition p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${category.bgColor}`}>
                    <Icon className={`w-5 h-5 ${category.color}`} />
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                      {category.title}
                      <span className="px-2 py-0.5 bg-gray-200 text-gray-700 text-xs rounded-full font-medium">
                        {category.skills.length}
                      </span>
                    </h3>
                    <p className="text-xs text-gray-600">{category.description}</p>
                  </div>
                </div>
                {hasSkills && (
                  isExpanded ? 
                    <ChevronUp className="w-5 h-5 text-gray-600" /> :
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>

              {/* Category Content */}
              {isExpanded && hasSkills && (
                <div className="p-4 space-y-3 bg-white">
                  {category.skills.map((skill) => renderSkillCard(skill, category.key))}
                </div>
              )}

              {isExpanded && !hasSkills && (
                <div className="p-8 text-center bg-white">
                  <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No skills in this category yet</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Footer */}
      {selectedSkills.size > 0 && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-gray-900 mb-1">
                {selectedSkills.size} {selectedSkills.size === 1 ? 'skill' : 'skills'} selected
              </div>
              <div className="text-sm text-gray-600">
                Ready to start learning?
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedSkills(new Set())}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold text-sm"
              >
                Clear
              </button>
              <button
                onClick={() => {
                  // Handle finding courses for selected skills
                  console.log('Finding courses for:', Array.from(selectedSkills));
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-sm flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                Find Courses
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillsList;
import React from 'react';
import { AlertTriangle, MessageCircle } from 'lucide-react';

export const StudentCard = ({ student, onContact, onViewProfile }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-orange-100 text-orange-700';
      case 'low':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getProgressColor = (score) => {
    if (score < 60) return 'bg-red-500';
    if (score < 75) return 'bg-orange-500';
    return 'bg-green-500';
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const getInterventions = (priority) => {
    switch (priority) {
      case 'high':
        return [
          'Schedule immediate one-on-one session',
          'Send personalized email with resources',
          'Review and update career matching criteria'
        ];
      case 'medium':
        return [
          'Send reminder to complete profile',
          'Recommend skill assessment tests',
          'Share relevant career exploration resources'
        ];
      case 'low':
        return [
          'Monitor progress over next week',
          'Suggest additional courses for skill gaps'
        ];
      default:
        return [];
    }
  };

  return (
    <div className="p-6 hover:bg-gray-50 transition border-b border-gray-200 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
            {getInitials(student.name)}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="font-semibold text-gray-900">{student.name}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(student.priority)}`}>
                {student.priority} priority
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                {student.cohort}
              </span>
            </div>

            <div className="text-sm text-gray-600 mb-3">{student.email}</div>

            <div className="flex items-center gap-2 text-sm text-red-600 mb-4">
              <AlertTriangle className="w-4 h-4" />
              <span className="font-medium">{student.issue}</span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Match Score</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getProgressColor(student.matchScore)}`}
                      style={{ width: `${student.matchScore}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{student.matchScore}%</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Profile Complete</div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${student.completionRate}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{student.completionRate}%</span>
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Last Active</div>
                <div className="text-sm font-semibold text-gray-900">{student.lastActive}</div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <div className="text-sm font-medium text-blue-900 mb-2">Recommended Interventions:</div>
              <ul className="text-sm text-blue-700 space-y-1">
                {getInterventions(student.priority).map((intervention, index) => (
                  <li key={index}>• {intervention}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={onContact}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-sm flex items-center gap-2 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            Contact
          </button>
          <button
            onClick={onViewProfile}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold text-sm whitespace-nowrap"
          >
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
};
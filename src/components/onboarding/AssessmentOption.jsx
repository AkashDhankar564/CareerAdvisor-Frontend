import { ChevronRight } from 'lucide-react';

export const AssessmentOption = ({ title, description, duration, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition text-left"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
          <span className="text-xs text-gray-500 mt-1 inline-block">{duration}</span>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400" />
      </div>
    </button>
  );
};
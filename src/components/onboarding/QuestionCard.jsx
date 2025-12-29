import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const QuestionCard = ({ question, answer, onAnswer, Icon }) => {
  const renderOptions = () => {
    switch (question.type) {
      case 'scale':
        return (
          <div className="flex justify-between items-center gap-2">
            <span className="text-sm text-gray-600">{question.scaleLabels.min}</span>
            <div className="flex gap-2">
              {[...Array(question.scaleMax - question.scaleMin + 1)].map((_, i) => {
                const value = question.scaleMin + i;
                return (
                  <button
                    key={value}
                    onClick={() => onAnswer(value)}
                    className={`w-12 h-12 rounded-lg border-2 transition ${
                      answer === value
                        ? 'border-blue-600 bg-blue-50 text-blue-600 font-semibold'
                        : 'border-gray-300 hover:border-blue-300'
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
            <span className="text-sm text-gray-600">{question.scaleLabels.max}</span>
          </div>
        );

      case 'multiple':
        return (
          <div className="space-y-3">
            {question.options.map(option => {
              const selected = answer?.includes(option.value);
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    const current = answer || [];
                    const updated = selected
                      ? current.filter(v => v !== option.value)
                      : [...current, option.value];
                    onAnswer(updated);
                  }}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    selected
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{option.label}</span>
                    {selected && <CheckCircle2 className="w-5 h-5 text-blue-600" />}
                  </div>
                </button>
              );
            })}
          </div>
        );

      case 'single':
        return (
          <div className="space-y-3">
            {question.options.map(option => {
              const selected = answer === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => onAnswer(option.value)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition ${
                    selected
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{option.label}</span>
                    {selected && <CheckCircle2 className="w-5 h-5 text-blue-600" />}
                  </div>
                </button>
              );
            })}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-start gap-4 mb-6">
        {Icon && (
          <div className="bg-blue-100 p-3 rounded-lg">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
        )}
        <div className="flex-1">
          <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">
            {question.category}
          </span>
          <h2 className="text-2xl font-bold text-gray-900 mt-1">
            {question.question}
          </h2>
        </div>
      </div>
      {renderOptions()}
    </div>
  );
};
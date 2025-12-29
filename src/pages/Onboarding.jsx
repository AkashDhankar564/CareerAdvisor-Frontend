// ============================================
// src/pages/Onboarding.jsx
// ============================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuestionCard } from '../components/onboarding/QuestionCard';
import { ProgressBar } from '../components/onboarding/ProgressBar';
import { AssessmentOption } from '../components/onboarding/AssessmentOption';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { questions } from '../data/questions';
import { onboarding } from '../utils/api';

export const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showAssessment, setShowAssessment] = useState(false);

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;
  const isAnswered = answers[currentQuestion?.id];

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = async () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Submit answers to API
      try {
        await onboarding.submitAnswers(userId, answers);
        setShowAssessment(true);
      } catch (error) {
        console.error('Error submitting answers:', error);
        setShowAssessment(true); // Continue even on error
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  if (showAssessment) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h2>
              <p className="text-gray-600">Would you like to take optional skill assessments?</p>
            </div>

            <div className="space-y-4">
              <AssessmentOption
                title="Coding Assessment"
                description="5 minute puzzle - measures problem solving"
                duration="5 minutes"
                onClick={() => navigate('/assessment/coding')}
              />
              <AssessmentOption
                title="Aptitude Test"
                description="10 minute test - logical reasoning"
                duration="10 minutes"
                onClick={() => navigate('/assessment/aptitude')}
              />
            </div>

            <div className="mt-8 flex gap-4">
              <button
                onClick={() => navigate('/assessment/coding')}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Take Assessments
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="flex-1 border border-gray-300 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-50 transition font-semibold"
              >
                Skip to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-3xl mx-auto">
        <ProgressBar
          current={currentStep + 1}
          total={questions.length}
          percentage={Math.round(progress)}
        />

        <QuestionCard
          question={currentQuestion}
          answer={answers[currentQuestion.id]}
          onAnswer={(answer) => handleAnswer(currentQuestion.id, answer)}
        />

        <div className="flex justify-between items-center mt-6">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 text-gray-700 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold"
          >
            {currentStep === questions.length - 1 ? 'Complete' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};



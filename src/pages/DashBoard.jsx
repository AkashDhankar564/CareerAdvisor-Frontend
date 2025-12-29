import { TrendingUp, AlertCircle } from 'lucide-react';
import { Header } from '../components/shared/Header';
import { CareerCard } from '../components/dashboard/CareerCard';
import { ProfileStats } from '../components/dashboard/ProfileStats';
import { NextSteps } from '../components/dashboard/NextSteps';
import { useCareerMatching } from '../hooks/useCareerMatching';

export const Dashboard = () => {
  const navigate = useNavigate();
  const user = { name: 'John Doe', email: 'john@example.com' };
  
  // Mock user profile - replace with actual user data
  const userProfile = {
    interests: ['technology', 'analytical'],
    skills: ['programming', 'problem-solving'],
    subjects: ['mathematics', 'science'],
    preferences: { environment: 'flexible' }
  };

  const { topMatches, loading } = useCareerMatching(user.id, userProfile);
  
  const profileCompletion = 85;
  const stats = {
    careersMatched: 12,
    skillsAssessed: 8,
    coursesSaved: 5,
    profileCompletion: 85
  };

  const nextSteps = [
    { id: 1, title: 'Take a coding assessment', description: 'Validate your programming skills' },
    { id: 2, title: 'Schedule counselor session', description: 'Discuss your career path' },
    { id: 3, title: 'Explore courses', description: 'Build missing skills' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user.name.split(' ')[0]}!</h2>
          <p className="text-gray-600">Here are your personalized career recommendations</p>
        </div>

        {profileCompletion < 100 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 flex items-start gap-4">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-1">Complete your profile for better recommendations</h3>
              <p className="text-sm text-blue-700 mb-3">You're {profileCompletion}% done. Add more details to improve your career matches.</p>
              <div className="w-full bg-blue-200 rounded-full h-2 mb-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${profileCompletion}%` }} />
              </div>
              <button className="text-sm text-blue-600 font-semibold hover:text-blue-700">
                Complete Profile →
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-xl font-bold text-gray-900">Your Top Career Matches</h3>
              </div>
              {loading ? (
                <div className="p-6 text-center">Loading careers...</div>
              ) : (
                <div>
                  {topMatches.map((career, index) => (
                    <CareerCard
                      key={career.id}
                      career={career}
                      rank={index + 1}
                      onViewCourses={() => navigate(`/courses?career=${career.id}`)}
                      onViewDetails={() => navigate(`/careers/${career.id}`)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <ProfileStats stats={stats} />
            <NextSteps steps={nextSteps} />
            
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg shadow-sm p-6 text-white">
              <TrendingUp className="w-8 h-8 mb-3 opacity-90" />
              <h3 className="font-bold mb-2">Market Insight</h3>
              <p className="text-sm text-blue-100">
                Tech careers are growing 25% faster than average. Your top matches are in high demand!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import { ArrowLeft, Heart, BookOpen, DollarSign, TrendingUp, Clock } from 'lucide-react';
import { Header } from '../components/shared/Header';
import { SkillsList } from '../components/career/SkillsList';
import { CourseCard } from '../components/career/CourseCard';
import { CareerPath } from '../components/career/CareerPath';
import { careers as careersData, courses as coursesData } from '../data/careers';

export const CareerDetail = () => {
  const navigate = useNavigate();
  const { careerId } = useParams();
  const [isSaved, setIsSaved] = useState(false);
  
  // Find career from data
  const career = careersData.find(c => c.id === careerId);
  
  if (!career) {
    return <div>Career not found</div>;
  }

  const recommendedCourses = career.courses.map(courseId => coursesData[courseId]).filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={{ name: 'John Doe' }} />

      <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white/90 hover:text-white transition mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>

          <div className="flex items-start justify-between gap-8">
            <div className="flex-1">
              <div className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">
                {career.category}
              </div>
              <h1 className="text-4xl font-bold mb-4">{career.title}</h1>
              <p className="text-xl text-blue-100 mb-6">{career.description}</p>

              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  <div>
                    <div className="text-sm text-blue-200">Salary Range</div>
                    <div className="font-semibold">
                      ${career.salaryRange.entry.toLocaleString()} - ${career.salaryRange.senior.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  <div>
                    <div className="text-sm text-blue-200">Growth Rate</div>
                    <div className="font-semibold">{career.growth.rate}% ({career.growth.period})</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <div>
                    <div className="text-sm text-blue-200">Work Schedule</div>
                    <div className="font-semibold">{career.workEnvironment.schedule}</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition font-semibold flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  View Courses
                </button>
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`px-6 py-3 rounded-lg transition font-semibold flex items-center gap-2 ${
                    isSaved ? 'bg-white text-blue-600' : 'bg-white/20 text-white border border-white/30 hover:bg-white/30'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Save Career'}
                </button>
              </div>
            </div>

            <div className="flex-shrink-0 bg-white rounded-2xl p-6 text-gray-900 shadow-xl">
              <div className="text-center">
                <div className="text-5xl font-bold text-green-600 mb-1">92%</div>
                <div className="text-sm text-gray-600">Career Match</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <SkillsList skills={career.requiredSkills} userSkills={['programming', 'problem-solving']} />
            <CareerPath roles={career.careerPath} />

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recommended Courses</h2>
              <div className="space-y-4">
                {recommendedCourses.map(course => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onEnroll={() => window.open(course.url, '_blank')}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Additional sidebar content */}
          </div>
        </div>
      </div>
    </div>
  );
};

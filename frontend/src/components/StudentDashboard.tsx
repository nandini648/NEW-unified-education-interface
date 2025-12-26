import DashboardLayout from './ui/DashboardLayout';
import KPICard from './ui/KPICard';
import { 
  Award, 
  Calendar, 
  BookOpen, 
  DollarSign,
  TrendingUp,
  Briefcase,
  FileText,
  Target
} from 'lucide-react';
import { Page } from '../App';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

interface StudentDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function StudentDashboard({ onNavigate, onLogout }: StudentDashboardProps) {
  // Mock data
  const semesterPerformance = [
    { semester: 'Sem 1', cgpa: 7.8 },
    { semester: 'Sem 2', cgpa: 8.1 },
    { semester: 'Sem 3', cgpa: 8.4 },
    { semester: 'Sem 4', cgpa: 8.6 },
    { semester: 'Sem 5', cgpa: 8.8 },
    { semester: 'Sem 6', cgpa: 8.9 },
  ];

  const subjectScores = [
    { subject: 'Data Structures', score: 88 },
    { subject: 'Algorithms', score: 92 },
    { subject: 'Database', score: 85 },
    { subject: 'Networks', score: 90 },
    { subject: 'OS', score: 87 },
  ];

  const skillsRadar = [
    { skill: 'Programming', level: 85 },
    { skill: 'Communication', level: 78 },
    { skill: 'Problem Solving', level: 90 },
    { skill: 'Teamwork', level: 82 },
    { skill: 'Leadership', level: 75 },
  ];

  const projects = [
    { 
      title: 'E-Commerce Platform', 
      tech: 'React, Node.js, MongoDB', 
      status: 'Completed',
      grade: 'A+'
    },
    { 
      title: 'Machine Learning Model', 
      tech: 'Python, TensorFlow, Scikit-learn', 
      status: 'Completed',
      grade: 'A'
    },
    { 
      title: 'Mobile App Development', 
      tech: 'React Native, Firebase', 
      status: 'In Progress',
      grade: '-'
    },
  ];

  const internships = [
    { company: 'Google India', role: 'Software Engineering Intern', duration: 'Summer 2023', status: 'Completed' },
    { company: 'Microsoft', role: 'AI/ML Intern', duration: 'Winter 2024', status: 'Completed' },
  ];

  const certifications = [
    { name: 'AWS Cloud Practitioner', provider: 'Amazon', date: 'Feb 2024' },
    { name: 'Full Stack Development', provider: 'Coursera', date: 'Jan 2024' },
    { name: 'Data Science Specialization', provider: 'edX', date: 'Dec 2023' },
  ];

  const placementRecommendations = [
    { company: 'Google', role: 'Software Engineer', package: '₹45 LPA', match: 95 },
    { company: 'Amazon', role: 'SDE II', package: '₹42 LPA', match: 92 },
    { company: 'Microsoft', role: 'Software Developer', package: '₹40 LPA', match: 90 },
    { company: 'Adobe', role: 'Member of Technical Staff', package: '₹38 LPA', match: 88 },
  ];

  return (
    <DashboardLayout 
      title="Student Dashboard" 
      role="student"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Student Info Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 rounded-xl p-6 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <div className="text-indigo-100 mb-1">Student ID</div>
              <div>STU-2024-12345</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Name</div>
              <div>Priya Sharma</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Program</div>
              <div>B.Tech Computer Science</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Year</div>
              <div>3rd Year (Semester 6)</div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Current CGPA"
            value="8.9"
            icon={Award}
            trend="0.1↑"
            trendUp={true}
            color="indigo"
          />
          <KPICard
            title="Attendance"
            value="94.2%"
            icon={Calendar}
            color="emerald"
          />
          <KPICard
            title="Certifications"
            value="12"
            icon={FileText}
            trend="3 new"
            trendUp={true}
            color="purple"
          />
          <KPICard
            title="Scholarship Eligible"
            value="Yes"
            icon={DollarSign}
            color="blue"
          />
        </div>

        {/* Academic Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* CGPA Trend */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Academic Performance Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={semesterPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semester" />
                <YAxis domain={[7, 10]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="cgpa" stroke="#6366F1" strokeWidth={2} name="CGPA" />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
              <div className="text-emerald-900">Consistent Improvement</div>
              <div className="text-emerald-700">+1.1 points from Semester 1</div>
            </div>
          </div>

          {/* Subject Scores */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Current Semester Subject Scores</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectScores}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="score" fill="#10B981" name="Score %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skills & Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Skills Radar */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Skills Assessment</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={skillsRadar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Skill Level" dataKey="level" stroke="#6366F1" fill="#6366F1" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Projects */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                Projects & Assignments
              </h3>
              <button className="text-indigo-600 hover:text-indigo-700">
                Add New
              </button>
            </div>
            <div className="space-y-3">
              {projects.map((project, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex justify-between items-start mb-2">
                    <div className="text-gray-900">{project.title}</div>
                    <span className={`px-2 py-1 rounded-full text-white ${
                      project.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-500'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="text-gray-600 mb-2">{project.tech}</div>
                  {project.grade !== '-' && (
                    <div className="text-indigo-600">Grade: {project.grade}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Internships & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Internships */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5 text-emerald-600" />
              <h3 className="text-gray-900">Internship Experience</h3>
            </div>
            <div className="space-y-3">
              {internships.map((internship, idx) => (
                <div key={idx} className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="text-gray-900 mb-1">{internship.role}</div>
                  <div className="text-emerald-700 mb-1">{internship.company}</div>
                  <div className="text-gray-600">{internship.duration}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-purple-600" />
              <h3 className="text-gray-900">Certifications</h3>
            </div>
            <div className="space-y-3">
              {certifications.map((cert, idx) => (
                <div key={idx} className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="text-gray-900 mb-1">{cert.name}</div>
                  <div className="flex justify-between items-center">
                    <span className="text-purple-700">{cert.provider}</span>
                    <span className="text-gray-600">{cert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Digital CV Preview */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              Digital CV Preview
            </h3>
            <div className="flex gap-2">
              <button className="text-indigo-600 hover:text-indigo-700 px-4 py-2 border border-indigo-600 rounded-lg">
                Edit CV
              </button>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                Download PDF
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="text-gray-600 mb-1">Education</div>
              <div className="text-gray-900">B.Tech CS • CGPA 8.9</div>
            </div>
            <div>
              <div className="text-gray-600 mb-1">Skills</div>
              <div className="text-gray-900">React, Python, ML, Cloud</div>
            </div>
            <div>
              <div className="text-gray-600 mb-1">Experience</div>
              <div className="text-gray-900">2 Internships • 3 Projects</div>
            </div>
          </div>
        </div>

        {/* Placement Recommendations */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-indigo-600" />
            <h3 className="text-gray-900">AI-Powered Placement Recommendations</h3>
          </div>
          <div className="space-y-3">
            {placementRecommendations.map((rec, idx) => (
              <div key={idx} className="p-4 bg-gradient-to-r from-indigo-50 to-emerald-50 rounded-lg border border-indigo-200 flex justify-between items-center">
                <div>
                  <div className="text-gray-900 mb-1">{rec.company}</div>
                  <div className="text-gray-600">{rec.role}</div>
                </div>
                <div className="text-right">
                  <div className="text-emerald-700 mb-1">{rec.package}</div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${rec.match}%` }} />
                    </div>
                    <span className="text-indigo-600">{rec.match}% Match</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fee & Scholarship */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Fee History */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <h3 className="text-gray-900">Fee Payment History</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                <div>
                  <div className="text-gray-900">Semester 6 Fee</div>
                  <div className="text-gray-600">Jan 2024</div>
                </div>
                <span className="text-emerald-700">₹45,000 Paid</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                <div>
                  <div className="text-gray-900">Semester 5 Fee</div>
                  <div className="text-gray-600">Jul 2023</div>
                </div>
                <span className="text-emerald-700">₹45,000 Paid</span>
              </div>
            </div>
          </div>

          {/* Scholarship Status */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-blue-600" />
              <h3 className="text-gray-900">Scholarship Status</h3>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="text-blue-900 mb-1">Merit Scholarship 2024</div>
                <div className="text-blue-700 mb-2">₹50,000 per year</div>
                <div className="text-emerald-600">✓ Active</div>
              </div>
              <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                <div className="text-indigo-900 mb-1">PM Scholarship Eligible</div>
                <div className="text-indigo-700 mb-2">Apply by Mar 15, 2024</div>
                <button
  onClick={() => window.open("https://scholarships.gov.in/", "_blank")}
  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

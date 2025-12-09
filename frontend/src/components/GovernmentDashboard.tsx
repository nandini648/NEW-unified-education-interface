import DashboardLayout from './ui/DashboardLayout';
import KPICard from './ui/KPICard';
import SchemeManagement from './SchemeManagement';
import DetailedViews from './DetailedViews';
import { useState } from 'react';
import { 
  School, 
  Users, 
  GraduationCap, 
  DollarSign, 
  TrendingDown,
  AlertTriangle,
  Download,
  Award,
  BookOpen,
  Activity
} from 'lucide-react';
import { Page } from '../App';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

interface GovernmentDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function GovernmentDashboard({ onNavigate, onLogout }: GovernmentDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'schemes' | 'institutions' | 'teachers' | 'students'>('overview');

  // Mock data for charts
  const stateData = [
    { state: 'Maharashtra', students: 2400000, institutions: 8500 },
    { state: 'UP', students: 3200000, institutions: 9800 },
    { state: 'Karnataka', students: 1800000, institutions: 5600 },
    { state: 'Tamil Nadu', students: 1900000, institutions: 6200 },
    { state: 'Gujarat', students: 1500000, institutions: 4800 },
    { state: 'Rajasthan', students: 1400000, institutions: 4500 },
  ];

  const enrollmentTrend = [
    { year: '2019', students: 10200000 },
    { year: '2020', students: 10800000 },
    { year: '2021', students: 11200000 },
    { year: '2022', students: 11800000 },
    { year: '2023', students: 12100000 },
    { year: '2024', students: 12400000 },
  ];

  const schemeUtilization = [
    { scheme: 'PM Scholarships', utilized: 85, budget: 100 },
    { scheme: 'SWAYAM', utilized: 72, budget: 100 },
    { scheme: 'NPTEL', utilized: 68, budget: 100 },
    { scheme: 'Digital India', utilized: 91, budget: 100 },
    { scheme: 'Skill India', utilized: 76, budget: 100 },
  ];

  const nirfDistribution = [
    { category: 'Top 100', count: 42 },
    { category: '101-200', count: 68 },
    { category: '201-300', count: 95 },
    { category: 'Others', count: 8234 },
  ];

  const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444'];

  const redFlagInstitutions = [
    { name: 'ABC College of Engineering', issue: 'Low Pass Rate (< 40%)', severity: 'high' },
    { name: 'XYZ University', issue: 'Accreditation Expired', severity: 'high' },
    { name: 'PQR Institute', issue: 'High Dropout Rate (22%)', severity: 'medium' },
    { name: 'LMN College', issue: 'Faculty Shortage', severity: 'medium' },
  ];

  return (
    <DashboardLayout 
      title="Government Dashboard" 
      role="government"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl p-2 shadow-sm border border-gray-200">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'overview'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Activity className="w-5 h-5" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('schemes')}
              className={`px-6 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'schemes'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <DollarSign className="w-5 h-5" />
              Scheme Management
            </button>
            <button
              onClick={() => setActiveTab('institutions')}
              className={`px-6 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'institutions'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <School className="w-5 h-5" />
              Institutions
            </button>
            <button
              onClick={() => setActiveTab('teachers')}
              className={`px-6 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'teachers'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <GraduationCap className="w-5 h-5" />
              Teachers
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`px-6 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                activeTab === 'students'
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Users className="w-5 h-5" />
              Students
            </button>
          </div>
        </div>

        {/* Conditional Rendering Based on Active Tab */}
        {activeTab === 'schemes' && <SchemeManagement />}
        {activeTab === 'institutions' && <DetailedViews activeView="institutions" />}
        {activeTab === 'teachers' && <DetailedViews activeView="teachers" />}
        {activeTab === 'students' && <DetailedViews activeView="students" />}

        {/* Overview Tab Content */}
        {activeTab === 'overview' && (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <KPICard
                title="Total Institutions"
                value="45,234"
                icon={School}
                trend="5.2%"
                trendUp={true}
                color="indigo"
              />
              <KPICard
                title="Total Students"
                value="12.4M"
                icon={Users}
                trend="3.8%"
                trendUp={true}
                color="emerald"
              />
              <KPICard
                title="Total Teachers"
                value="842K"
                icon={GraduationCap}
                trend="2.1%"
                trendUp={true}
                color="blue"
              />
              <KPICard
                title="Active Schemes"
                value="127"
                icon={DollarSign}
                trend="8 new"
                trendUp={true}
                color="purple"
              />
              <KPICard
                title="Dropout Rate"
                value="8.4%"
                icon={TrendingDown}
                trend="1.2%"
                trendUp={false}
                color="red"
              />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* State-wise Performance */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-900 mb-4">State-wise Student Enrollment</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={stateData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="state" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="students" fill="#6366F1" name="Students" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Enrollment Trend */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-900 mb-4">Enrollment Trend (Last 6 Years)</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={enrollmentTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="students" stroke="#10B981" strokeWidth={2} name="Students" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Scheme Utilization */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-900 mb-4">Government Scheme Utilization</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={schemeUtilization} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="scheme" type="category" width={120} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="utilized" fill="#10B981" name="Utilized %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* NIRF Distribution */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-900 mb-4">NIRF Ranking Distribution</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={nirfDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ category, count }) => `${category}: ${count}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {nirfDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Performance Monitoring Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Institution Performance */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-900 flex items-center gap-2">
                    <Award className="w-5 h-5 text-indigo-600" />
                    Top Performing Institutions
                  </h3>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'IIT Delhi', score: 98.5, rank: 1 },
                    { name: 'IISc Bangalore', score: 97.8, rank: 2 },
                    { name: 'IIT Bombay', score: 96.2, rank: 3 },
                    { name: 'IIT Madras', score: 95.9, rank: 4 },
                    { name: 'IIT Kanpur', score: 94.7, rank: 5 },
                  ].map((inst) => (
                    <div key={inst.rank} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                          {inst.rank}
                        </div>
                        <div>
                          <div className="text-gray-900">{inst.name}</div>
                          <div className="text-gray-500">NIRF Score: {inst.score}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Teacher Performance Insights */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-900 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-emerald-600" />
                    Teacher Performance Metrics
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">Research Publications</span>
                      <span className="text-emerald-700">142,580</span>
                    </div>
                    <div className="w-full bg-emerald-200 rounded-full h-2">
                      <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '85%' }} />
                    </div>
                  </div>
                  
                  <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">APAR Completed</span>
                      <span className="text-indigo-700">98.2%</span>
                    </div>
                    <div className="w-full bg-indigo-200 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '98%' }} />
                    </div>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">Training Programs</span>
                      <span className="text-blue-700">5,423 Active</span>
                    </div>
                    <div className="w-full bg-blue-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '72%' }} />
                    </div>
                  </div>

                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">Average Student Rating</span>
                      <span className="text-purple-700">4.3 / 5.0</span>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '86%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Red Flag Institutions & Data Download */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Red Flag Institutions */}
              <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    Red-Flag Institutions Alert
                  </h3>
                  <button className="text-indigo-600 hover:text-indigo-700">
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {redFlagInstitutions.map((inst, idx) => (
                    <div key={idx} className="flex items-start justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex-1">
                        <div className="text-gray-900 mb-1">{inst.name}</div>
                        <div className="text-gray-600 flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                          {inst.issue}
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-white ${
                        inst.severity === 'high' ? 'bg-red-600' : 'bg-orange-500'
                      }`}>
                        {inst.severity === 'high' ? 'High' : 'Medium'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Download Center */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <Download className="w-5 h-5 text-indigo-600" />
                  
                  <h3 className="text-gray-900">Data Download</h3>
                </div>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
                    <span className="text-indigo-700">State Report (PDF)</span>
                    <Download className="w-4 h-4 text-indigo-600" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors">
                    <span className="text-emerald-700">Enrollment Data (Excel)</span>
                    <Download className="w-4 h-4 text-emerald-600" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <span className="text-blue-700">Teacher Stats (CSV)</span>
                    <Download className="w-4 h-4 text-blue-600" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                    <span className="text-purple-700">Scheme Report (PDF)</span>
                    <Download className="w-4 h-4 text-purple-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Student Lifecycle Tracking */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                <h3 className="text-gray-900">Student Lifecycle Overview</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg">
                  <div className="text-indigo-900 mb-1">3.2M</div>
                  <div className="text-indigo-700">New Admissions (2024)</div>
                </div>
                <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
                  <div className="text-emerald-900 mb-1">2.8M</div>
                  <div className="text-emerald-700">Graduations (2024)</div>
                </div>
                <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                  <div className="text-orange-900 mb-1">1.04M</div>
                  <div className="text-orange-700">Dropouts (8.4%)</div>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <div className="text-purple-900 mb-1">1.9M</div>
                  <div className="text-purple-700">Placement (68%)</div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
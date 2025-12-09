import DashboardLayout from './ui/DashboardLayout';
import KPICard from './ui/KPICard';
import { 
  BookOpen, 
  Calendar, 
  FileText, 
  Award,
  TrendingUp,
  Users,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { Page } from '../App';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { useState } from 'react';

interface TeacherDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function TeacherDashboard({ onNavigate, onLogout }: TeacherDashboardProps) {
  // Mock data
  const classPerformance = [
    { class: 'CS-301', avgScore: 78, attendance: 88 },
    { class: 'CS-401', avgScore: 82, attendance: 85 },
    { class: 'CS-501', avgScore: 75, attendance: 90 },
    { class: 'CS-502', avgScore: 80, attendance: 87 },
  ];

  const workloadTrend = [
    { month: 'Jan', hours: 42 },
    { month: 'Feb', hours: 45 },
    { month: 'Mar', hours: 38 },
    { month: 'Apr', hours: 40 },
    { month: 'May', hours: 44 },
    { month: 'Jun', hours: 41 },
  ];

  const timetable = [
    { day: 'Monday', time: '9:00-10:00', subject: 'Data Structures', class: 'CS-301', room: 'A-201' },
    { day: 'Monday', time: '11:00-12:00', subject: 'Algorithms', class: 'CS-401', room: 'B-105' },
    { day: 'Tuesday', time: '10:00-11:00', subject: 'Database Systems', class: 'CS-501', room: 'A-301' },
    { day: 'Tuesday', time: '2:00-3:00', subject: 'Machine Learning', class: 'CS-502', room: 'C-202' },
    { day: 'Wednesday', time: '9:00-10:00', subject: 'Data Structures', class: 'CS-301', room: 'A-201' },
  ];
     

  const publications = [
    { 
      title: 'Deep Learning Applications in Computer Vision', 
      journal: 'IEEE Transactions', 
      year: 2024,
      citations: 12 
    },
    { 
      title: 'Efficient Algorithm Design for Big Data', 
      journal: 'ACM Computing Surveys', 
      year: 2024,
      citations: 8 
    },
    { 
      title: 'Neural Networks: A Comprehensive Study', 
      journal: 'Springer LNCS', 
      year: 2023,
      citations: 24 
    },
  ];
  const [publicationList, setPublicationList] = useState(publications);
  const [showModal, setShowModal] = useState(false);

  const [newPub, setNewPub] = useState({
    title: "",
    journal: "",
    year: "",
    citations: ""
  });

  const certifications = [
    { name: 'Advanced Teaching Methodology', provider: 'NPTEL', date: 'Mar 2024', status: 'Completed' },
    { name: 'AI/ML Research Workshop', provider: 'IIT Bombay', date: 'Jan 2024', status: 'Completed' },
    { name: 'Academic Leadership Program', provider: 'UGC', date: 'Ongoing', status: 'In Progress' },
  ];

  return (
    <DashboardLayout 
      title="Teacher Dashboard" 
      role="teacher"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Teacher Info Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 rounded-xl p-6 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <div className="text-indigo-100 mb-1">APAR ID</div>
              <div>APAR-2024-45678</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Name</div>
              <div>Dr. Rajesh Kumar</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Department</div>
              <div>Computer Science & Engineering</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Experience</div>
              <div>12 Years</div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Classes per Week"
            value="18"
            icon={BookOpen}
            color="indigo"
          />
          <KPICard
            title="Research Papers"
            value="24"
            icon={FileText}
            trend="3 this year"
            trendUp={true}
            color="emerald"
          />
          <KPICard
            title="Student Rating"
            value="4.7/5"
            icon={Award}
            color="purple"
          />
          <KPICard
            title="APAR Score"
            value="92/100"
            icon={TrendingUp}
            trend="Excellent"
            trendUp={true}
            color="blue"
          />
        </div>

        {/* APAR Summary */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-indigo-600" />
              APAR Summary 2024
            </h3>
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              View Full Report
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-indigo-50 rounded-lg">
              <div className="text-indigo-700 mb-2">Teaching</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-indigo-200 rounded-full h-2">
                  <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '95%' }} />
                </div>
                <span className="text-indigo-900">95/100</span>
              </div>
            </div>
            <div className="p-4 bg-emerald-50 rounded-lg">
              <div className="text-emerald-700 mb-2">Research</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-emerald-200 rounded-full h-2">
                  <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '88%' }} />
                </div>
                <span className="text-emerald-900">88/100</span>
              </div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-purple-700 mb-2">Admin Work</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-purple-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '90%' }} />
                </div>
                <span className="text-purple-900">90/100</span>
              </div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-blue-700 mb-2">Overall Score</div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-blue-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }} />
                </div>
                <span className="text-blue-900">92/100</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timetable & Workload */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Timetable Viewer */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-indigo-600" />
              <h3 className="text-gray-900">This Week's Timetable</h3>
            </div>
            <div className="space-y-2">
              {timetable.map((slot, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-indigo-50 hover:border-indigo-200 transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <div className="text-gray-900">{slot.subject}</div>
                    <span className="text-indigo-600 px-2 py-1 bg-indigo-100 rounded">{slot.class}</span>
                  </div>
                  <div className="text-gray-600 grid grid-cols-3 gap-2">
                    <span>{slot.day}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {slot.time}
                    </span>
                    <span>Room: {slot.room}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          

          {/* Workload Analytics */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Workload Analytics (Hours/Week)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={workloadTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[35, 50]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="hours" stroke="#6366F1" strokeWidth={2} name="Work Hours" />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
              <div className="text-emerald-900">Average: 41.7 hours/week</div>
              <div className="text-emerald-700">Within optimal range (35-45 hours)</div>
            </div>
          </div>
        </div>

        {/* Class Performance & Research */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Class Performance */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Class Performance Insights</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={classPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="class" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="avgScore" fill="#6366F1" name="Avg Score" />
                <Bar dataKey="attendance" fill="#10B981" name="Attendance %" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Research Publications */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                Research Publications
              </h3>
              <button 
              onClick={() => setShowModal(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                 >
                      Add New
                  </button>

            </div>
            <div className="space-y-3">
              {publicationList.map((pub, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="text-gray-900 mb-1">{pub.title}</div>
                  <div className="text-gray-600 mb-2">{pub.journal} • {pub.year}</div>
                  <div className="flex items-center gap-2 text-emerald-600">
                    <Award className="w-4 h-4" />
                    <span>{pub.citations} Citations</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-indigo-50 rounded-lg">
              <div className="text-indigo-900">Total Publications: 24</div>
              <div className="text-indigo-700">H-Index: 12 • Total Citations: 342</div>
            </div>
          </div>
        </div>

        {/* Training & Certifications */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-600" />
              Training & Certification Status
            </h3>
            <button className="text-indigo-600 hover:text-indigo-700">
              Browse Courses
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {certifications.map((cert, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <div className="text-gray-900">{cert.name}</div>
                  <span className={`px-2 py-1 rounded-full text-white ${
                    cert.status === 'Completed' ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}>
                    {cert.status === 'Completed' ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                  </span>
                </div>
                <div className="text-gray-600 mb-1">{cert.provider}</div>
                <div className="text-gray-500">{cert.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Student Engagement Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <Users className="w-8 h-8 text-indigo-600 mb-3" />
            <div className="text-gray-900 mb-1">Total Students</div>
            <div className="text-gray-600">248</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <TrendingUp className="w-8 h-8 text-emerald-600 mb-3" />
            <div className="text-gray-900 mb-1">Avg. Performance</div>
            <div className="text-gray-600">78.8%</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <Calendar className="w-8 h-8 text-purple-600 mb-3" />
            <div className="text-gray-900 mb-1">Avg. Attendance</div>
            <div className="text-gray-600">87.5%</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <Award className="w-8 h-8 text-blue-600 mb-3" />
            <div className="text-gray-900 mb-1">Mentorship Rating</div>
            <div className="text-gray-600">4.7/5.0</div>
          </div>
        </div>
      </div>
      {/* Student Engagement Stats here ... */}

/* 👇 PASTE THE MODAL CODE HERE 👇 */
{showModal && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md space-y-4">
      
      <h3 className="text-lg font-semibold text-gray-900">Add Research Publication</h3>

      {/* Title */}
      <input
        type="text"
        placeholder="Publication Title"
        className="w-full border border-gray-300 rounded-lg p-2"
        value={newPub.title}
        onChange={(e) => setNewPub({ ...newPub, title: e.target.value })}
      />

      {/* Journal */}
      <input
        type="text"
        placeholder="Journal Name"
        className="w-full border border-gray-300 rounded-lg p-2"
        value={newPub.journal}
        onChange={(e) => setNewPub({ ...newPub, journal: e.target.value })}
      />

      {/* Year */}
      <input
        type="number"
        placeholder="Year"
        className="w-full border border-gray-300 rounded-lg p-2"
        value={newPub.year}
        onChange={(e) => setNewPub({ ...newPub, year: e.target.value })}
      />

      {/* Citations */}
      <input
        type="number"
        placeholder="Citations"
        className="w-full border border-gray-300 rounded-lg p-2"
        value={newPub.citations}
        onChange={(e) => setNewPub({ ...newPub, citations: e.target.value })}
      />

      {/* Action buttons */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          onClick={() => setShowModal(false)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            if (!newPub.title || !newPub.journal || !newPub.year) {
              alert("Please fill all fields");
              return;
            }
            setPublicationList([
              ...publicationList,
              {
                title: newPub.title,
                journal: newPub.journal,
                year: Number(newPub.year),
                citations: Number(newPub.citations)
              }
            ]);
            setNewPub({ title: "", journal: "", year: "", citations: "" });
            setShowModal(false);
          }}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Save
        </button>
      </div>

    </div>
  </div>
)}

/* END OF MODAL */

    </DashboardLayout>
  );
}

import { useState } from 'react';
import { Search, Filter, Eye, Edit, Trash2, Download, GraduationCap } from 'lucide-react';

interface Teacher {
  id: string;
  name: string;
  employeeId: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  qualification: string;
  experience: number;
  aparId: string;
  publications: number;
  employmentType: string;
  status: 'Active' | 'Inactive';
}

export default function ViewTeachers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filterDesignation, setFilterDesignation] = useState('All');

  // Mock teacher data
  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      employeeId: 'EMP2020001',
      email: 'rajesh.kumar@institution.edu',
      phone: '9876543210',
      designation: 'Professor',
      department: 'Computer Science',
      qualification: 'Ph.D',
      experience: 18,
      aparId: 'APAR-2024-001',
      publications: 45,
      employmentType: 'Permanent',
      status: 'Active'
    },
    {
      id: '2',
      name: 'Dr. Priya Sharma',
      employeeId: 'EMP2021002',
      email: 'priya.sharma@institution.edu',
      phone: '9876543211',
      designation: 'Associate Professor',
      department: 'Electronics',
      qualification: 'Ph.D',
      experience: 12,
      aparId: 'APAR-2024-002',
      publications: 32,
      employmentType: 'Permanent',
      status: 'Active'
    },
    {
      id: '3',
      name: 'Dr. Amit Patel',
      employeeId: 'EMP2019003',
      email: 'amit.patel@institution.edu',
      phone: '9876543212',
      designation: 'Professor',
      department: 'Mechanical',
      qualification: 'Ph.D',
      experience: 20,
      aparId: 'APAR-2024-003',
      publications: 58,
      employmentType: 'Permanent',
      status: 'Active'
    },
    {
      id: '4',
      name: 'Ms. Sneha Reddy',
      employeeId: 'EMP2022004',
      email: 'sneha.reddy@institution.edu',
      phone: '9876543213',
      designation: 'Assistant Professor',
      department: 'Physics',
      qualification: 'M.Tech',
      experience: 5,
      aparId: 'APAR-2024-004',
      publications: 12,
      employmentType: 'Contract',
      status: 'Active'
    },
    {
      id: '5',
      name: 'Dr. Vijay Singh',
      employeeId: 'EMP2020005',
      email: 'vijay.singh@institution.edu',
      phone: '9876543214',
      designation: 'Associate Professor',
      department: 'Mathematics',
      qualification: 'Ph.D',
      experience: 14,
      aparId: 'APAR-2024-005',
      publications: 28,
      employmentType: 'Permanent',
      status: 'Active'
    },
  ]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this teacher?')) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };
  
  // EXPORT CSV FUNCTION
const handleExportCSV = () => {
  if (!teachers.length) {
    alert("No teacher data to export!");
    return;
  }

  const csvHeaders =
    "Name,Employee ID,Email,Phone,Designation,Department,Qualification,Experience,APAR ID,Publications,Employment Type,Status\n";

  const csvRows = teachers
    .map((t) =>
      [
        t.name,
        t.employeeId,
        t.email,
        t.phone,
        t.designation,
        t.department,
        t.qualification,
        t.experience,
        t.aparId,
        t.publications,
        t.employmentType,
        t.status,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csvHeaders + csvRows], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "teachers-data.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// IMPORT CSV FUNCTION
const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const text = event.target?.result as string;
    const rows = text.split("\n").slice(1);

    const newTeachers: Teacher[] = rows
      .map((row) => row.split(","))
      .filter((col) => col.length >= 12)
      .map((col) => ({
        id: crypto.randomUUID(),
        name: col[0].replace(/"/g, ""),
        employeeId: col[1].replace(/"/g, ""),
        email: col[2].replace(/"/g, ""),
        phone: col[3].replace(/"/g, ""),
        designation: col[4].replace(/"/g, ""),
        department: col[5].replace(/"/g, ""),
        qualification: col[6].replace(/"/g, ""),
        experience: parseInt(col[7]),
        aparId: col[8].replace(/"/g, ""),
        publications: parseInt(col[9]),
        employmentType: col[10].replace(/"/g, ""),
        status: col[11].replace(/"/g, "") as "Active" | "Inactive",
      }));

    setTeachers((prev) => [...prev, ...newTeachers]);
    alert("Teachers imported successfully!");
  };

  reader.readAsText(file);
};


  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         teacher.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         teacher.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         teacher.aparId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment = filterDepartment === 'All' || teacher.department === filterDepartment;
    const matchesDesignation = filterDesignation === 'All' || teacher.designation === filterDesignation;
    return matchesSearch && matchesDepartment && matchesDesignation;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center justify-between w-full">
          <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
      <GraduationCap className="w-6 h-6 text-indigo-600" />
    </div>
    <div>
      <h2 className="text-2xl font-bold text-gray-900">View Teachers</h2>
      <p className="text-gray-600">Manage and view all faculty members</p>
    </div>


  {/* Import & Export Buttons */}
  <div className="flex gap-3">
    {/* IMPORT BUTTON */}
    <label className="cursor-pointer bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm flex items-center gap-2">
      📤 Import CSV
      <input
        type="file"
        accept=".csv"
        onChange={handleImportCSV}
        className="hidden"
      />
    </label>

    {/* EXPORT BUTTON */}
    <button
      onClick={handleExportCSV}
      className="cursor-pointer bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2 text-sm"
    >
      <Download className="w-4 h-4" />
      Export CSV
    </button>
  </div>


          </div>
          
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, ID, email or APAR ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              >
                <option value="All">All Departments</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Physics">Physics</option>
                <option value="Mathematics">Mathematics</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={filterDesignation}
                onChange={(e) => setFilterDesignation(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              >
                <option value="All">All Designations</option>
                <option value="Professor">Professor</option>
                <option value="Associate Professor">Associate Professor</option>
                <option value="Assistant Professor">Assistant Professor</option>
                <option value="Lecturer">Lecturer</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Total Teachers</div>
            <div className="text-2xl font-bold text-gray-900">{teachers.length}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Active Faculty</div>
            <div className="text-2xl font-bold text-emerald-600">
              {teachers.filter(t => t.status === 'Active').length}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Avg Experience</div>
            <div className="text-2xl font-bold text-indigo-600">
              {Math.round(teachers.reduce((acc, t) => acc + t.experience, 0) / teachers.length)} yrs
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Total Publications</div>
            <div className="text-2xl font-bold text-purple-600">
              {teachers.reduce((acc, t) => acc + t.publications, 0)}
            </div>
          </div>
        </div>

        {/* Teachers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Teacher Details</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Designation</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Department</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Qualification</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Experience</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Publications</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{teacher.name}</div>
                      <div className="text-sm text-gray-500">{teacher.employeeId}</div>
                      <div className="text-xs text-gray-400">APAR: {teacher.aparId}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{teacher.email}</div>
                      <div className="text-sm text-gray-500">{teacher.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{teacher.designation}</div>
                      <div className="text-xs text-gray-500">{teacher.employmentType}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {teacher.department}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                        {teacher.qualification}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {teacher.experience} years
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-sm ${
                        teacher.publications >= 40 ? 'bg-emerald-100 text-emerald-700' :
                        teacher.publications >= 20 ? 'bg-blue-100 text-blue-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {teacher.publications}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        teacher.status === 'Active' 
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {teacher.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(teacher.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredTeachers.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-200">
            <GraduationCap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No teachers found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}

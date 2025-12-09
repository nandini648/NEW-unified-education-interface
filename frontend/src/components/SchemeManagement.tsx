import { useState } from 'react';
import { Plus, X, DollarSign, Calendar, Users, Target, Edit, Trash2, Search } from 'lucide-react';

interface Scheme {
  id: string;
  name: string;
  budget: string;
  duration: string;
  beneficiaries: string;
  utilization: number;
  status: 'Active' | 'Inactive' | 'Draft';
  category: string;
  launchDate: string;
}

export default function SchemeManagement() {
  const [schemes, setSchemes] = useState<Scheme[]>([
    {
      id: '1',
      name: 'PM Scholarship Scheme',
      budget: '₹500 Cr',
      duration: '2023-2025',
      beneficiaries: '2.4M Students',
      utilization: 85,
      status: 'Active',
      category: 'Scholarship',
      launchDate: 'Jan 2023'
    },
    {
      id: '2',
      name: 'SWAYAM - Digital Learning',
      budget: '₹320 Cr',
      duration: '2022-2024',
      beneficiaries: '5.8M Students',
      utilization: 72,
      status: 'Active',
      category: 'Education Technology',
      launchDate: 'Jun 2022'
    },
    {
      id: '3',
      name: 'NPTEL - Quality Enhancement',
      budget: '₹280 Cr',
      duration: '2021-2024',
      beneficiaries: '3.2M Students',
      utilization: 68,
      status: 'Active',
      category: 'Quality Enhancement',
      launchDate: 'Mar 2021'
    },
    {
      id: '4',
      name: 'Digital India Initiative',
      budget: '₹450 Cr',
      duration: '2023-2026',
      beneficiaries: '8.5M Students',
      utilization: 91,
      status: 'Active',
      category: 'Infrastructure',
      launchDate: 'Apr 2023'
    },
    {
      id: '5',
      name: 'Skill India Program',
      budget: '₹380 Cr',
      duration: '2022-2025',
      beneficiaries: '4.1M Students',
      utilization: 76,
      status: 'Active',
      category: 'Skill Development',
      launchDate: 'Aug 2022'
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Active' | 'Inactive' | 'Draft'>('All');
  const [newScheme, setNewScheme] = useState({
    name: '',
    budget: '',
    duration: '',
    beneficiaries: '',
    category: '',
    launchDate: '',
    status: 'Draft' as 'Active' | 'Inactive' | 'Draft'
  });

  const handleAddScheme = () => {
    if (newScheme.name && newScheme.budget && newScheme.category) {
      const scheme: Scheme = {
        id: Date.now().toString(),
        ...newScheme,
        utilization: 0
      };
      setSchemes([...schemes, scheme]);
      setShowAddModal(false);
      setNewScheme({
        name: '',
        budget: '',
        duration: '',
        beneficiaries: '',
        category: '',
        launchDate: '',
        status: 'Draft'
      });
    }
  };

  const handleRemoveScheme = (id: string) => {
    if (confirm('Are you sure you want to remove this scheme?')) {
      setSchemes(schemes.filter(s => s.id !== id));
    }
  };

  const handleToggleStatus = (id: string) => {
    setSchemes(schemes.map(s => 
      s.id === id 
        ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' as 'Active' | 'Inactive' | 'Draft' }
        : s
    ));
  };

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         scheme.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'All' || scheme.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-gray-900 mb-2">Scheme Management</h2>
          <p className="text-gray-600">Manage government education schemes and programs</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add New Scheme
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search schemes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
            />
          </div>
          <div className="flex gap-2">
            {(['All', 'Active', 'Inactive', 'Draft'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  filterStatus === status
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Total Schemes</span>
            <DollarSign className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="text-gray-900">{schemes.length}</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Active Schemes</span>
            <Target className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-gray-900">{schemes.filter(s => s.status === 'Active').length}</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Total Budget</span>
            <DollarSign className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-gray-900">₹1,930 Cr</div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Beneficiaries</span>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-gray-900">24M Students</div>
        </div>
      </div>

      {/* Schemes List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-gray-700">Scheme Name</th>
                <th className="px-6 py-3 text-left text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-gray-700">Budget</th>
                <th className="px-6 py-3 text-left text-gray-700">Duration</th>
                <th className="px-6 py-3 text-left text-gray-700">Beneficiaries</th>
                <th className="px-6 py-3 text-left text-gray-700">Utilization</th>
                <th className="px-6 py-3 text-left text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredSchemes.map((scheme) => (
                <tr key={scheme.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-gray-900">{scheme.name}</div>
                    <div className="text-gray-500">Launch: {scheme.launchDate}</div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{scheme.category}</td>
                  <td className="px-6 py-4 text-gray-700">{scheme.budget}</td>
                  <td className="px-6 py-4 text-gray-700">{scheme.duration}</td>
                  <td className="px-6 py-4 text-gray-700">{scheme.beneficiaries}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div 
                          className="bg-indigo-600 h-2 rounded-full" 
                          style={{ width: `${scheme.utilization}%` }}
                        />
                      </div>
                      <span className="text-gray-700">{scheme.utilization}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleToggleStatus(scheme.id)}
                      className={`px-3 py-1 rounded-full ${
                        scheme.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-700'
                          : scheme.status === 'Inactive'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {scheme.status}
                    </button>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleRemoveScheme(scheme.id)}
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

      {/* Add Scheme Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-gray-900">Add New Scheme</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Scheme Name *</label>
                <input
                  type="text"
                  value={newScheme.name}
                  onChange={(e) => setNewScheme({ ...newScheme, name: e.target.value })}
                  placeholder="e.g., National Education Mission"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Category *</label>
                  <select
                    value={newScheme.category}
                    onChange={(e) => setNewScheme({ ...newScheme, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                  >
                    <option value="">Select Category</option>
                    <option value="Scholarship">Scholarship</option>
                    <option value="Education Technology">Education Technology</option>
                    <option value="Quality Enhancement">Quality Enhancement</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Skill Development">Skill Development</option>
                    <option value="Research & Innovation">Research & Innovation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Budget *</label>
                  <input
                    type="text"
                    value={newScheme.budget}
                    onChange={(e) => setNewScheme({ ...newScheme, budget: e.target.value })}
                    placeholder="e.g., ₹500 Cr"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Duration</label>
                  <input
                    type="text"
                    value={newScheme.duration}
                    onChange={(e) => setNewScheme({ ...newScheme, duration: e.target.value })}
                    placeholder="e.g., 2024-2027"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Launch Date</label>
                  <input
                    type="text"
                    value={newScheme.launchDate}
                    onChange={(e) => setNewScheme({ ...newScheme, launchDate: e.target.value })}
                    placeholder="e.g., Jan 2024"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Target Beneficiaries</label>
                <input
                  type="text"
                  value={newScheme.beneficiaries}
                  onChange={(e) => setNewScheme({ ...newScheme, beneficiaries: e.target.value })}
                  placeholder="e.g., 2.5M Students"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Status</label>
                <select
                  value={newScheme.status}
                  onChange={(e) => setNewScheme({ ...newScheme, status: e.target.value as 'Active' | 'Inactive' | 'Draft' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                >
                  <option value="Draft">Draft</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddScheme}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add Scheme
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

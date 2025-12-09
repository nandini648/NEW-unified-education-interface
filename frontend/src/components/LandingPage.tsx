import { BarChart3, GraduationCap, School, Users, TrendingUp, Shield, Database } from 'lucide-react';
import { UserRole } from '../App';

interface LandingPageProps {
  onLoginClick: (role: UserRole) => void;
}

export default function LandingPage({ onLoginClick }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
               <img
          src="/assets/logo.png"
          alt="Government Logo" 
          className="w-24 h-24 rounded-full border-2 border-white shadow-md"
         />
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-emerald-500 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-900">U-EDIP</span>
            </div>
            <div className="flex gap-4">
              <button className="text-gray-600 hover:text-indigo-600 transition-colors">
                About
              </button>
              <button className="text-gray-600 hover:text-indigo-600 transition-colors">
                Features
              </button>
              <button className="text-gray-600 hover:text-indigo-600 transition-colors">
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full mb-6">
            
            <Shield className="w-4 h-4" />
            <span></span>
          </div>
          <h1 className="text-gray-900 mb-6">
            U-EDIP: Unified Education Data Intelligence Platform
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto mb-12">
            A single national platform to track student lifecycle, teacher performance, institution ranking, and scheme analytics. 
            Empowering education through data-driven insights and comprehensive monitoring.
          </p>

          {/* KPI Highlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <School className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
              <div className="text-gray-900 mb-1">45,234</div>
              <div className="text-gray-600">Total Institutions</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <Users className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
              <div className="text-gray-900 mb-1">12.4M</div>
              <div className="text-gray-600">Total Students</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <GraduationCap className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
              <div className="text-gray-900 mb-1">842K</div>
              <div className="text-gray-600">Total Teachers</div>
            </div>
          </div>

          {/* Login Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onLoginClick('government')}
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg flex items-center gap-2"
            >
              <Shield className="w-5 h-5" />
              Government Login
            </button>
            <button
              onClick={() => onLoginClick('institution')}
              className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors shadow-lg flex items-center gap-2"
            >
              <School className="w-5 h-5" />
              Institution Login
            </button>
            <button
              onClick={() => onLoginClick('teacher')}
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors shadow-lg border-2 border-indigo-600 flex items-center gap-2"
            >
              <GraduationCap className="w-5 h-5" />
              Teacher Login
            </button>
            <button
              onClick={() => onLoginClick('student')}
              className="bg-white text-emerald-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors shadow-lg border-2 border-emerald-600 flex items-center gap-2"
            >
              <Users className="w-5 h-5" />
              Student Login
            </button>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
            <div className="w-14 h-14 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Real-time Analytics</h3>
            <p className="text-gray-600">
              Comprehensive dashboards with live data on student performance, teacher metrics, and institutional rankings.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
            <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <Database className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Unified Database</h3>
            <p className="text-gray-600">
              Single source of truth for all education data across India, ensuring consistency and accessibility.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
            <div className="w-14 h-14 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-8 h-8 text-indigo-600" />
            </div>
            <h3 className="text-gray-900 mb-2">Performance Tracking</h3>
            <p className="text-gray-600">
              Monitor and improve educational outcomes with AI-powered insights and predictive analytics.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p>© 2025 U-EDIP - Unified Education Data Intelligence Platform</p>
            <p className="mt-2">Ministry of Education, Government of India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

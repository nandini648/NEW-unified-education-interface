import { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import GovernmentDashboard from './components/GovernmentDashboard';
import InstitutionDashboard from './components/InstitutionDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import SettingsPage from './components/SettingsPage';
import UserProfile from './components/UserProfile';

export type UserRole = 'government' | 'institution' | 'teacher' | 'student' | null;
export type Page = 'landing' | 'login' | 'dashboard' | 'settings' | 'profile';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentPage('landing');
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    if (currentPage === 'landing') {
      return <LandingPage onLoginClick={(role) => {
        setUserRole(role);
        setCurrentPage('login');
      }} />;
    }

    if (currentPage === 'login') {
      return <LoginPage role={userRole} onLogin={handleLogin} onBack={() => setCurrentPage('landing')} />;
    }

    if (currentPage === 'settings') {
      return <SettingsPage role={userRole} onNavigate={navigateTo} onLogout={handleLogout} />;
    }

    if (currentPage === 'profile') {
      return <UserProfile role={userRole} onNavigate={navigateTo} onLogout={handleLogout} />;
    }

    // Dashboard pages
    switch (userRole) {
      case 'government':
        return <GovernmentDashboard onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'institution':
        return <InstitutionDashboard onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'teacher':
        return <TeacherDashboard onNavigate={navigateTo} onLogout={handleLogout} />;
      case 'student':
        return <StudentDashboard onNavigate={navigateTo} onLogout={handleLogout} />;
      default:
        return <LandingPage onLoginClick={(role) => {
          setUserRole(role);
          setCurrentPage('login');
        }} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}
    </div>
  );
}

export default App;

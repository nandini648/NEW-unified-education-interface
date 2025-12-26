import { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import GovernmentDashboard from './components/GovernmentDashboard';
import InstitutionDashboard from './components/InstitutionDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import SettingsPage from './components/SettingsPage';
import UserProfile from './components/UserProfile';

// 👉 Chatbot Component Import
import ChatWindow from "./components/ChatWindow.tsx";
 // ⚠️ Make sure file name is correct!

export type UserRole = 'government' | 'institution' | 'teacher' | 'student' | null;
export type Page = 'landing' | 'login' | 'dashboard' | 'settings' | 'profile';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);

  // 👉 Chatbot Toggle State
  const [openChat, setOpenChat] = useState(false);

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
      return (
        <LandingPage 
          onLoginClick={(role) => {
            setUserRole(role);
            setCurrentPage('login');
          }} 
        />
      );
    }

    if (currentPage === 'login') {
      return (
        <LoginPage 
          role={userRole} 
          onLogin={handleLogin} 
          onBack={() => setCurrentPage('landing')} 
        />
      );
    }

    if (currentPage === 'settings') {
      return <SettingsPage role={userRole} onNavigate={navigateTo} onLogout={handleLogout} />;
    }

    if (currentPage === 'profile') {
      return <UserProfile role={userRole} onNavigate={navigateTo} onLogout={handleLogout} />;
    }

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
        return (
          <LandingPage 
            onLoginClick={(role) => {
              setUserRole(role);
              setCurrentPage('login');
            }} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}

      {/* ⭐ Floating Chat Icon */}
      <div
        onClick={() => setOpenChat(true)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#4F46E5",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          color: "white",
          fontSize: "28px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.3)",
          zIndex: 9999,
        }}
      >
        💬
      </div>

      {/* ⭐ Chatbot Popup Window */}
      {openChat && (
        <ChatWindow setOpenChat={setOpenChat} />
      )}
    </div>
  );
}

export default App;

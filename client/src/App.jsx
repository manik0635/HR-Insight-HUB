import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from './context/AppContext';
import Layout from './components/Layout';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import About from './pages/About';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import Employees from './pages/Employees';
import GapAnalysis from './pages/GapAnalysis';
import RoleAnalysis from './pages/RoleAnalysis';
import Recruitment from './pages/Recruitment';
import Training from './pages/Training';
import Chatbot from './pages/Chatbot';
import Messages from './pages/Messages';
import Settings from './pages/Settings';
import Leave from './pages/Leave';
import Feedback from './pages/Feedback';
import Profile from './pages/Profile';
import Rewards from './pages/Rewards';

export default function App() {
  const { token } = useContext(AppContext);
  const [activePage, setActivePage] = useState(token ? 'dashboard' : 'home');

  // Keep activePage in sync with authentication status dynamically
  useEffect(() => {
    if (token) {
      if (activePage === 'login' || activePage === 'home') {
        setActivePage('dashboard');
      }
    } else {
      const allowedGuestPages = ['login', 'home', 'about', 'contact'];
      if (!allowedGuestPages.includes(activePage)) {
        setActivePage('home');
      }
    }
  }, [token]);

  // Handle unauthenticated routes
  if (!token) {
    switch (activePage) {
      case 'login':
        return <Login setActivePage={setActivePage} />;
      case 'about':
        return <About setActivePage={setActivePage} />;
      case 'contact':
        return <Contact setActivePage={setActivePage} />;
      case 'home':
      default:
        return <Home setActivePage={setActivePage} />;
    }
  }

  // Handle authenticated routing viewport
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard setActivePage={setActivePage} />;
      case 'employees':
        return <Employees />;
      case 'gap-analysis':
        return <GapAnalysis />;
      case 'role-analysis':
        return <RoleAnalysis />;
      case 'recruitment':
        return <Recruitment />;
      case 'training':
        return <Training />;
      case 'chatbot':
        return <Chatbot />;
      case 'messages':
        return <Messages />;
      case 'leave':
        return <Leave />;
      case 'feedback':
        return <Feedback />;
      case 'profile':
        return <Profile />;
      case 'rewards':
        return <Rewards />;
      case 'settings':
        return <Settings setActivePage={setActivePage} />;
      case 'contact':
        return <Contact setActivePage={setActivePage} />;
      case 'about':
        return <About setActivePage={setActivePage} />;
      default:
        return <Dashboard setActivePage={setActivePage} />;
    }
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {renderPage()}
    </Layout>
  );
}

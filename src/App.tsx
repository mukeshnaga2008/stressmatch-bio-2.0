import React, { useState, useEffect } from 'react';
import { store } from './services/store';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { OnboardingModal } from './components/common/OnboardingModal';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';

// Authenticated App Pages
import { DashboardPage } from './pages/app/DashboardPage';
import { FarmsPage } from './pages/app/FarmsPage';
import { SoilSensePage } from './pages/app/SoilSensePage';
import { CropMatchPage } from './pages/app/CropMatchPage';
import { FarmProfitPage } from './pages/app/FarmProfitPage';
import { MicrobialEvidencePage } from './pages/app/MicrobialEvidencePage';
import { ConsortiumDesignPage } from './pages/app/ConsortiumDesignPage';
import { ValidationPlannerPage } from './pages/app/ValidationPlannerPage';
import { ClimateWaterPage } from './pages/app/ClimateWaterPage';
import { DecisionReportsPage } from './pages/app/DecisionReportsPage';
import { ResearchLibraryPage } from './pages/app/ResearchLibraryPage';
import { SettingsPage } from './pages/app/SettingsPage';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);
  const [, forceUpdate] = useState(0);

  // Subscribe to store updates
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      forceUpdate((n) => n + 1);
    });
    return unsubscribe;
  }, []);

  // Handle browser back / forward
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route protection
  const isAuthenticated = !!store.currentUser;
  const isAppRoute = currentPath.startsWith('/app');

  // If visiting authenticated route without login
  if (isAppRoute && !isAuthenticated) {
    return <LoginPage navigate={navigate} />;
  }

  // If logged in and visiting login or signup, redirect to dashboard
  if (isAuthenticated && (currentPath === '/login' || currentPath === '/signup')) {
    navigate('/app/dashboard');
  }

  // Determine active authenticated page title
  const getPageTitle = (path: string): string => {
    switch (path) {
      case '/app/dashboard':
        return 'System Overview & Decision Summary';
      case '/app/farms':
        return 'My Farms & Land Parcels';
      case '/app/soil':
        return 'SoilSense Diagnostics';
      case '/app/crops':
        return 'CropMatch Suitability';
      case '/app/profit':
        return 'FarmProfit Economics & Scenarios';
      case '/app/microbial-evidence':
        return 'StressMatch Bio Evidence Engine';
      case '/app/consortium':
        return 'Consortium Design Studio';
      case '/app/validation':
        return 'Controlled Validation Planner';
      case '/app/environment':
        return 'Climate, Water & Stress Risk';
      case '/app/decision-reports':
        return 'Unified Decision Dossier';
      case '/app/research-library':
        return 'Scientific Research Library';
      case '/app/settings':
        return 'Profile & System Settings';
      default:
        return 'StressMatch Bio 2.0';
    }
  };

  // Render Public or Authenticated View
  if (!isAppRoute) {
    if (currentPath === '/login') {
      return <LoginPage navigate={navigate} />;
    }
    if (currentPath === '/signup') {
      return <SignupPage navigate={navigate} />;
    }
    if (currentPath === '/forgot-password') {
      return <ForgotPasswordPage navigate={navigate} />;
    }
    // Default to Landing Page with specific section jump/tab
    return <LandingPage navigate={navigate} initialTab={currentPath} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Authenticated Sidebar */}
      <Sidebar
        currentPath={currentPath}
        navigate={navigate}
        isOpenMobile={isSidebarOpenMobile}
        setIsOpenMobile={setIsSidebarOpenMobile}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <TopBar
          pageTitle={getPageTitle(currentPath)}
          navigate={navigate}
          setIsOpenMobile={setIsSidebarOpenMobile}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {currentPath === '/app/dashboard' && <DashboardPage navigate={navigate} />}
          {currentPath === '/app/farms' && <FarmsPage navigate={navigate} />}
          {currentPath === '/app/soil' && <SoilSensePage navigate={navigate} />}
          {currentPath === '/app/crops' && <CropMatchPage navigate={navigate} />}
          {currentPath === '/app/profit' && <FarmProfitPage navigate={navigate} />}
          {currentPath === '/app/microbial-evidence' && <MicrobialEvidencePage navigate={navigate} />}
          {currentPath === '/app/consortium' && <ConsortiumDesignPage navigate={navigate} />}
          {currentPath === '/app/validation' && <ValidationPlannerPage navigate={navigate} />}
          {currentPath === '/app/environment' && <ClimateWaterPage navigate={navigate} />}
          {currentPath === '/app/decision-reports' && <DecisionReportsPage navigate={navigate} />}
          {currentPath === '/app/research-library' && <ResearchLibraryPage navigate={navigate} />}
          {currentPath === '/app/settings' && <SettingsPage navigate={navigate} />}
        </main>
      </div>

      {/* Onboarding Wizard Modal if not yet completed */}
      {isAuthenticated && store.currentUser && !store.currentUser.onboardingCompleted && (
        <OnboardingModal
          isOpen={true}
          onClose={() => store.updateProfile({ onboardingCompleted: true })}
        />
      )}
    </div>
  );
}

export default App;

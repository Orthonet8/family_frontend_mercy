import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import MembersPage from './pages/MembersPage';
import FamiliesPage from './pages/FamiliesPage';
import FavoritesPage from './pages/FavoritesPage';
import ProfilePage from './pages/ProfilePage';
import EditProfilePage from './pages/EditProfilePage';
import DonationPage from './pages/DonationPage';

import LandingPage from './pages/auth/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import SignUpPage from './pages/auth/SignUpPage';
import SetPasswordPage from './pages/auth/SetPaswordPage';
import BottomNavBar from './components/BottonNavBar';
import ExampleFamily from './pages/ExampleFamily';
import SettingsPage from './pages/SettignPage';



function AppRoutes() {
  const location = useLocation();

  // Define routes where BottomNavBar should be hidden
  const hideNavPaths = ['/', '/login', '/signup', '/set-password'];
  const hideBottomNav = hideNavPaths.includes(location.pathname);

  return (
    <div className="pb-16">
      <Routes>
        {/* Auth pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/set-password" element={<SetPasswordPage />} />

        {/* Main app pages */}
        <Route path="/members" element={<MembersPage />} />
        <Route path="/families" element={<FamiliesPage />} />
        <Route path="/family/:familyName" element={<ExampleFamily />} />

        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/account/me" element={<ProfilePage />} />
    
        <Route path="/account/edit" element={<EditProfilePage />} />
        <Route path="/donation" element={<DonationPage />} />
         
         <Route path="/settings" element={<SettingsPage />} /> 
      </Routes>

      {!hideBottomNav && <BottomNavBar />}
    </div>
  );
}

const App = () => {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;

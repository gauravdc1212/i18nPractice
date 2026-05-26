import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../../Layout/MainLayout";

import HomePage from "../../pages/HomePage";

import DashboardPage from "../../features/dashboard/pages/DashboardPage";

import ProfilePage from "../../features/profile/pages/ProfilePage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />

          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;

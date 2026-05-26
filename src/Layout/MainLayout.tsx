import { Outlet, Link } from "react-router-dom";

import LanguageSwitcher from "../components/common/LanguageSwitcher";

function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex gap-6">
            <Link to="/">Home</Link>

            <Link to="/dashboard">Dashboard</Link>

            <Link to="/profile">Profile</Link>
          </div>

          <LanguageSwitcher />
        </div>
      </nav>

      {/* Page Content */}
      <main className="max-w-6xl mx-auto p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;

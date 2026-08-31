import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import MobileTabBar from '../components/layout/MobileTabBar';

export default function DashboardLayout() {
  return (
    <div className="flex bg-black text-white min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Topbar />
        <div className="p-6 pb-24 md:pb-6 max-w-7xl mx-auto">
          <Outlet />
        </div>
      </div>
      <MobileTabBar />
    </div>
  );
}

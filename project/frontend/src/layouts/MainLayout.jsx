import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function MainLayout() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </div>
  );
}

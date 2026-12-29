import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollTruck from '../common/ScrollTruck';

/**
 * Persistent layout for public marketing pages so Header and Footer
 * stay mounted without re-animating or refreshing across route changes.
 */
const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <ScrollTruck />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default PublicLayout;

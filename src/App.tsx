import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ScoutGroups from './components/ScoutGroups';
import StageDetails from './components/StageDetails';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Statistics from './components/Statistics';
import BadgeSystem from './components/BadgeSystem';
import LeadershipTeam from './components/LeadershipTeam';
import Testimonials from './components/Testimonials';
import HallOfFame from './components/HallOfFame';
import Resources from './components/Resources';
import News from './components/News';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Volunteer from './components/Volunteer';
import Footer from './components/Footer';
import MemberPortal from './components/MemberPortal';
import SectorAuth from './components/SectorAuth';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/useAuth';
import { scoutStages } from './data/stagesData';

function AppInner() {
  const { user, loading: authLoading, authError, retrySession, logout } = useAuth();
  const [portalOpen, setPortalOpen] = useState(false);
  const [currentStageId, setCurrentStageId] = useState<string | null>(null);

  useEffect(() => {
    function handleHash() {
      const hash = window.location.hash;
      
      // Handle stage pages
      if (hash.startsWith('#stage/')) {
        const stageId = hash.replace('#stage/', '');
        setCurrentStageId(stageId);
        return;
      }

      // Reset stage view if navigating away
      if (!hash.startsWith('#stage/')) {
        setCurrentStageId(null);
      }
      
      setPortalOpen(hash === '#portal');
    }
    
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Show stage detail page if a stage is selected
  if (currentStageId) {
    const stage = scoutStages.find((item) => item.id === currentStageId);
    return (
      <div className="font-sans" dir="rtl">
        <Navbar
          onPortalClick={() => window.location.hash = 'portal'}
        />
        <main>
          {!stage ? (
            <StageDetails stageId={currentStageId} />
          ) : authLoading ? (
            <div className="min-h-[60vh] flex items-center justify-center text-gray-500">جارٍ التحقق من الحساب...</div>
          ) : authError ? (
            <section className="min-h-[60vh] flex items-center justify-center px-4">
              <div className="max-w-lg text-center bg-white border border-amber-200 rounded-2xl p-8">
                <h1 className="text-2xl font-extrabold text-gray-900">تعذر التحقق من الجلسة</h1>
                <p role="alert" className="text-gray-600 mt-3">{authError}</p>
                <button onClick={() => void retrySession()} className="mt-6 bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-3 rounded-lg font-bold">إعادة المحاولة</button>
              </div>
            </section>
          ) : !user ? (
            <SectorAuth sectorId={stage.id} sectorName={stage.name} />
          ) : user.sectorId !== stage.id ? (
            <section className="min-h-[60vh] flex items-center justify-center px-4" dir="rtl">
              <div className="max-w-lg text-center bg-white border border-amber-200 rounded-2xl p-8">
                <h1 className="text-2xl font-extrabold text-gray-900">هذا القطاع غير مرتبط بحسابك</h1>
                <p className="text-gray-600 mt-3">حسابك مسجل لقطاع آخر. سجّل الخروج ثم ادخل إلى قطاعك المسجل.</p>
                <button onClick={logout} className="mt-6 bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-3 rounded-lg font-bold">تسجيل الخروج</button>
              </div>
            </section>
          ) : (
            <StageDetails stageId={currentStageId} onLogout={logout} />
          )}
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="font-sans" dir="rtl">
      <Navbar
        onPortalClick={() => window.location.hash = 'portal'}
      />

      <main>
        <Hero />
        <About />
        <ScoutGroups />
        <Statistics />
        <Events />
        <BadgeSystem />
        <Gallery />
        <LeadershipTeam />
        <Testimonials />
        <HallOfFame />
        <Resources />
        <News />
        <Volunteer />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      {portalOpen && (
        <MemberPortal onClose={() => { setPortalOpen(false); window.location.hash = 'hero'; }} />
      )}
    </div>
  );
}

export default function App() {
  return <AuthProvider><AppInner /></AuthProvider>;
}

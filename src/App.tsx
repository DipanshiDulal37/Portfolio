// ============================================================
// App — Main application layout
// ============================================================

import { useState, lazy, Suspense } from 'react';
import LoadingScreen from './components/features/LoadingScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgressBar from './components/layout/ScrollProgressBar';
import BackToTop from './components/layout/BackToTop';
import CursorGlow from './components/effects/CursorGlow';
import FloatingParticles from './components/effects/FloatingParticles';
import SparkleGeometry from './components/effects/SparkleGeometry';
import AIAssistant from './components/features/AIAssistant';
import Hero from './components/sections/Hero';

// Lazy load below-the-fold sections
const About = lazy(() => import('./components/sections/About'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Internship = lazy(() => import('./components/sections/Internship'));
const GitHubSection = lazy(() => import('./components/sections/GitHubSection'));
const Contact = lazy(() => import('./components/sections/Contact'));

function SectionFallback() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-300">
      <FloatingParticles count={100} className="fixed inset-0 z-0" />
      <SparkleGeometry className="fixed inset-0 z-0" />
      <CursorGlow />
      <ScrollProgressBar />
      <Navbar />

      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Experience />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Internship />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <GitHubSection />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>

      <Footer />
      <BackToTop />
      <AIAssistant />
    </div>
  );
}

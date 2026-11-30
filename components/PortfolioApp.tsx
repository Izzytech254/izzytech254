'use client';

import { useCallback, useState } from 'react';
import type { EventItem, ProjectItem } from '@/data/portfolio';
import AboutSection from './AboutSection';
import AnimeBackgroundVideo from './AnimeBackgroundVideo';
import CompetitionsSection from './CompetitionsSection';
import ContactSection from './ContactSection';
import EventLightbox from './EventLightbox';
import FaqSection from './FaqSection';
import FilmGrainAndCursor from './FilmGrainAndCursor';
import FlyThroughGallery from './FlyThroughGallery';
import HeroSection from './HeroSection';
import JourneySection from './JourneySection';
import MarqueeBand from './MarqueeBand';
import Navbar from './Navbar';
import PageLoader from './PageLoader';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import SmoothScrollProvider from './SmoothScrollProvider';
import StatsSection from './StatsSection';

interface PortfolioAppProps {
  initialProjects: ProjectItem[];
  initialProjectSource: 'github' | 'fallback';
}

export default function PortfolioApp({
  initialProjects,
  initialProjectSource,
}: PortfolioAppProps) {
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <SmoothScrollProvider isModalOpen={Boolean(activeEvent)}>
      <AnimeBackgroundVideo />
      <FilmGrainAndCursor />
      <PageLoader onComplete={handleLoaderComplete} />
      <Navbar />

      <main className="relative z-10 bg-transparent">
        <HeroSection loaderDone={loaderDone} />
        <AboutSection />
        <MarqueeBand onSelectEvent={setActiveEvent} />
        <StatsSection />
        <FlyThroughGallery onSelectEvent={setActiveEvent} />
        <ProjectsSection
          initialProjects={initialProjects}
          initialSource={initialProjectSource}
        />
        <JourneySection />
        <CompetitionsSection />
        <SkillsSection />
        <FaqSection />
      </main>

      <ContactSection />

      <EventLightbox
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
      />
    </SmoothScrollProvider>
  );
}

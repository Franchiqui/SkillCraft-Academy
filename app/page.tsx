import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/home/hero-section';
import FeatureGrid from '@/components/home/feature-grid';
import GameWorldPreview from '@/components/home/game-world-preview';
import SkillGamesCarousel from '@/components/home/skill-games-carousel';
import CommunityShowcase from '@/components/home/community-showcase';
import LoadingSpinner from '@/components/ui/loading-spinner';
import ErrorBoundary from '@/components/error-boundary';

const MentorAIPreview = dynamic(() => import('@/components/home/mentor-ai-preview'), {
  loading: () => <LoadingSpinner />
});

const PortfolioPreview = dynamic(() => import('@/components/home/portfolio-preview'), {
  loading: () => <LoadingSpinner />
});

export const metadata = {
  title: 'SkillCraft Academy | Domina habilidades, juega tu progreso',
  description: 'Plataforma de desarrollo de habilidades a través de juegos interactivos. Aprende comunicación, liderazgo, tecnología y creatividad con minijuegos, simuladores y mentoría con IA.',
  keywords: 'habilidades, juegos educativos, aprendizaje, desarrollo profesional, minijuegos, mentoría IA',
  openGraph: {
    type: 'website',
    title: 'SkillCraft Academy',
    description: 'Domina habilidades, juega tu progreso.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
};

export default function HomePage() {
  return (
    <main className="min-h-screen pb-24 bg-gradient-to-b from-slate-900 to-indigo-950">
      <ErrorBoundary>
        <Suspense fallback={<LoadingSpinner />}>
          <HeroSection />
        </Suspense>
      </ErrorBoundary>

      <div className="container mx-auto px-4 space-y-20 md:space-y-28">
        <ErrorBoundary>
          <section id="game-world" className="scroll-mt-20">
            <GameWorldPreview />
          </section>
        </ErrorBoundary>

        <ErrorBoundary>
          <section id="skill-games" className="scroll-mt-20">
            <SkillGamesCarousel />
          </section>
        </ErrorBoundary>

        <ErrorBoundary>
          <section id="features" className="scroll-mt-20">
            <FeatureGrid />
          </section>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<LoadingSpinner />}>
            <section id="mentorship" className="scroll-mt-20">
              <MentorAIPreview />
            </section>
          </Suspense>
        </ErrorBoundary>

        <ErrorBoundary>
          <section id="community" className="scroll-mt-20">
            <CommunityShowcase />
          </section>
        </ErrorBoundary>

        <ErrorBoundary>
          <Suspense fallback={<LoadingSpinner />}>
            <section id="portfolio" className="scroll-mt-20">
              <PortfolioPreview />
            </section>
          </Suspense>
        </ErrorBoundary>
      </div>

      <Footer />
    </main>
  );
}

import {
  AboutHero,
  AboutIntroduction,
  AboutValues,
  AboutBoard,
  AboutCTA,
} from '@/components/ui/About';

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden">
      <AboutHero />
      <AboutIntroduction />
      <AboutValues />
      <div className="my-10 border-t border-border/50" /> {/* Ngăn cách nhẹ */}
      <AboutBoard />
      <AboutCTA />
    </main>
  );
}
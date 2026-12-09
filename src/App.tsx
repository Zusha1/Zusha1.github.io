import { useCallback, useState } from 'react';
import { AchievementsSection } from '@/components/AchievementsSection';
import { ContactSection } from '@/components/ContactSection';
import { FloatingDock } from '@/components/FloatingDock';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { IntroCurtain } from '@/components/IntroCurtain';
import { Navbar } from '@/components/Navbar';
import { QrModal } from '@/components/QrModal';
import { SkillsSection } from '@/components/SkillsSection';
import { StarfieldCanvas } from '@/components/StarfieldCanvas';
import { Toast } from '@/components/Toast';
import { PROFILE } from '@/data/profile';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { useCodeforces } from '@/hooks/useCodeforces';
import { useTheme } from '@/hooks/useTheme';
import { useToast } from '@/hooks/useToast';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { message, showToast } = useToast();
  const { profile: cfProfile } = useCodeforces(PROFILE.codeforcesHandle);
  const audio = useAudioPlayer(PROFILE.soundtrack.audioSrc, showToast);

  const [qrOpen, setQrOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <div
      data-intro-ready={introDone ? 'true' : 'false'}
      className="relative min-h-screen bg-[#F7F7F5] text-zinc-950 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200"
    >
      <StarfieldCanvas theme={theme} />
      <IntroCurtain onComplete={handleIntroComplete} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onOpenQr={() => setQrOpen(true)} />

        <main className="mx-auto w-full max-w-[1160px] flex-1 px-5 sm:px-8">
          <HeroSection audio={audio} cfProfile={cfProfile} />
          <AchievementsSection cfProfile={cfProfile} />
          <SkillsSection />
          <ContactSection
            cfProfile={cfProfile}
            onOpenQr={() => setQrOpen(true)}
            onNotify={showToast}
          />
        </main>

        <Footer />
      </div>

      <FloatingDock audio={audio} theme={theme} onToggleTheme={toggleTheme} />
      <QrModal open={qrOpen} onClose={() => setQrOpen(false)} onNotify={showToast} />
      <Toast message={message} />
    </div>
  );
}

export default App;

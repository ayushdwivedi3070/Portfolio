'use client';

import { useEffect, useState } from 'react';
import { Hero } from './Hero';
import { About } from './About';
import { Skills } from './Skills';
import { Projects } from './Projects';
import { Certifications } from './Certifications';
import { Services } from './Services';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { ScrollProgress } from './MotionPrimitives';
import { AtmosphereCanvas, AtmosphereMode } from './AtmosphereCanvas';
import { QuoteAsciiSection } from './QuoteAsciiSection';
import { AskAyushWidget } from './AskAyushWidget';
import { DevTerminalModal } from './DevTerminalModal';
import { IntroCurtain } from './IntroCurtain';
import { PeekingBot } from './PeekingBot';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

function getSeasonFallback(): { mode: AtmosphereMode; label: string } {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const hour = now.getHours();
  const isNight = hour >= 20 || hour < 5;

  if (month >= 7 && month <= 9) {
    return { mode: 'rain', label: 'Monsoon' };
  }
  if (month === 12 || month === 1) {
    return { mode: 'snow', label: 'Winter' };
  }
  if (isNight) {
    return { mode: 'starlight', label: 'Night' };
  }
  return { mode: 'sunlight', label: 'Sunny' };
}

function mapWmoToAtmosphere(
  code: number,
  tempC: number,
  isDay: number
): { mode: AtmosphereMode; label: string } {
  // Rain / Drizzle / Thunderstorm
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) {
    return { mode: 'rain', label: `${Math.round(tempC)}°C · Rain` };
  }
  // Snow or Indian winter weather (<= 21°C)
  if ((code >= 71 && code <= 77) || code === 85 || code === 86 || tempC <= 21) {
    return { mode: 'snow', label: `${Math.round(tempC)}°C · Winter` };
  }
  // Clear night
  if (isDay === 0) {
    return { mode: 'starlight', label: `${Math.round(tempC)}°C · Night` };
  }
  return { mode: 'sunlight', label: `${Math.round(tempC)}°C · Sunny` };
}

export const PortfolioClient = () => {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [detected, setDetected] = useState<{ mode: AtmosphereMode; label: string; info: string }>(() => ({
    ...getSeasonFallback(),
    info: 'Season fallback',
  }));

  useEffect(() => {
    let cancelled = false;

    async function detectLiveWeather() {
      try {
        const geoRes = await fetch('https://get.geojs.io/v1/ip/geo.json', { cache: 'no-store' });
        if (!geoRes.ok) return;
        const geo = await geoRes.json();
        const lat = Number(geo.latitude);
        const lon = Number(geo.longitude);
        const city = geo.city || geo.region || 'Local';
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;

        const wxRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weather_code,temperature_2m,is_day&timezone=auto`,
          { cache: 'no-store' }
        );
        if (!wxRes.ok) return;
        const wx = await wxRes.json();
        const current = wx.current;
        if (!current || cancelled) return;

        const mapped = mapWmoToAtmosphere(
          Number(current.weather_code ?? 0),
          Number(current.temperature_2m ?? 25),
          Number(current.is_day ?? 1)
        );
        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setDetected({ ...mapped, info: `${city} · Live (${nowStr})` });
      } catch {
        // Keep season/time-of-day fallback silently
      }
    }

    detectLiveWeather();
    const id = setInterval(detectLiveWeather, 10 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <main className="relative">
      <IntroCurtain />
      <ScrollProgress />
      <AtmosphereCanvas mode={detected.mode} />
      <div className="relative z-20">
        <Navbar
          links={navLinks}
          atmosphere={detected.mode}
          weatherLabel={detected.label}
          weatherInfo={detected.info}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Services />
        <Contact />
        <QuoteAsciiSection />
        <Footer />
      </div>
      <AskAyushWidget />
      <PeekingBot onWaveClick={() => setTerminalOpen(true)} />
      <DevTerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </main>
  );
};

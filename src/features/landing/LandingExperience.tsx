'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { storage } from '@/lib/storage';
import { getFrameUrl } from './config';
import { FrameCanvas } from './scrubber/FrameCanvas';
import { TRACK_HEIGHT_VH } from './scrubber/scrollMapping';
import { useFrameLoader } from './scrubber/useFrameLoader';
import { useScrollFrames } from './scrubber/useScrollFrames';
import { ReducedMotionView } from './stops/ReducedMotionView';
import { StopOverlay } from './stops/StopOverlay';
import { AdPlayer } from './welcome/AdPlayer';
import { WelcomeScreen } from './welcome/WelcomeScreen';

type ExperiencePhase = 'checking' | 'welcome' | 'video' | 'landing';

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const emptySubscribe = () => () => {};

export function LandingExperience() {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const [phaseOverride, setPhaseOverride] = useState<'video' | 'landing' | null>(null);
  const [frame1Ready, setFrame1Ready] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    document.documentElement.classList.add('landing-no-scrollbar');
    return () => {
      document.documentElement.classList.remove('landing-no-scrollbar');
    };
  }, []);

  const phase: ExperiencePhase = !hydrated
    ? 'checking'
    : (phaseOverride ?? (storage.hasSeenWelcome() ? 'landing' : 'welcome'));

  // Begin loading frames while welcome screen shows (TRD Section 5).
  const frameLoader = useFrameLoader(hydrated && !prefersReducedMotion);
  const useCrossfadeMode = prefersReducedMotion || frameLoader.lowBandwidth;

  const { activeStop, showStoreButton, smoothProgressRef, scrollToStop } =
    useScrollFrames({
      trackRef,
      enabled: hydrated && !useCrossfadeMode,
      isLandingActive: phase === 'landing',
      onFrameChange: frameLoader.boostAround,
    });

  const handleFrame1Drawn = useCallback(() => {
    setFrame1Ready(true);
  }, []);

  const enterLanding = useCallback(() => {
    storage.markWelcomeSeen();
    setPhaseOverride('landing');
  }, []);

  const handleSkipToSite = useCallback(() => {
    storage.markWelcomeSeen();
    window.scrollTo(0, 0);
    setPhaseOverride('landing');
  }, []);

  const handleStartVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      enterLanding();
      return;
    }

    video.currentTime = 0;
    video.muted = false;

    try {
      const playPromise = video.play();
      setPhaseOverride('video');
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // PRD E7: If playback fails, go straight to landing.
          enterLanding();
        });
      }
    } catch {
      enterLanding();
    }
  }, [enterLanding]);

  return (
    <main className="relative min-h-dvh bg-iris text-parchment">
      {/* Underlying landing stage mounts immediately so frame 1 is painted before video ends */}
      {useCrossfadeMode ? (
        <ReducedMotionView
          isLandingActive={phase === 'landing'}
          onFirstFrameReady={handleFrame1Drawn}
          onWatchFilm={handleStartVideo}
        />
      ) : (
        <div
          ref={trackRef}
          style={{ height: `${TRACK_HEIGHT_VH}vh` }}
          className="relative bg-iris"
        >
          <div className="sticky top-0 h-dvh w-full overflow-hidden bg-iris">
            {/* Static frame 1 backdrop prevents blank flash before canvas bitmap decodes */}
            {!frame1Ready ? (
              <Image
                src={getFrameUrl(1)}
                alt=""
                fill
                priority
                className="object-cover"
              />
            ) : null}

            <FrameCanvas
              cache={frameLoader.cache}
              smoothProgressRef={smoothProgressRef}
              decodeVersion={frameLoader.decodeVersion}
              onFrame1Drawn={handleFrame1Drawn}
            />

            {phase === 'landing' ? (
              <StopOverlay
                activeStop={activeStop}
                showStoreButton={showStoreButton}
                onSelectStop={scrollToStop}
                onWatchFilm={handleStartVideo}
              />
            ) : null}

            {/* Subtle scroll cue only at Stop 1 when idle */}
            {phase === 'landing' && activeStop === 0 ? (
              <div
                aria-hidden="true"
                className="pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 animate-pulse font-mono text-[11px] uppercase tracking-[0.14em] text-parchment/75"
              >
                Scroll to explore ↓
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Welcome frosted overlay */}
      {phase === 'welcome' ? (
        <WelcomeScreen
          onStartVideo={handleStartVideo}
          onSkipToSite={handleSkipToSite}
        />
      ) : null}

      {/* Keep AdPlayer mounted so the promo film can be replayed anytime with sound */}
      <AdPlayer
        active={phase === 'video'}
        frame1Ready={frame1Ready}
        onVideoFinish={enterLanding}
        videoRef={videoRef}
      />
    </main>
  );
}

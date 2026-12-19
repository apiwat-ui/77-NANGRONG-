/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CampusMusicPlayer } from './audio/campusMusic';
import { HudOverlay } from './components/HudOverlay';
import { MobileWalkControls } from './components/MobileWalkControls';
import {
  AutoPreviewMode,
  LabelMode,
  LightingMode,
  SchoolMapCanvas,
  WalkInputState,
} from './components/SchoolMapCanvas';
import { CAMPUS_LOCATIONS } from './data/campusLocations';
import { DANCE_MOVES, DanceMoveId } from './three/playerCharacter';
import { WalkActionPrompt } from './three/walkInteractions';

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [labelMode, setLabelMode] = useState<LabelMode>('hidden');
  const [lightingMode, setLightingMode] = useState<LightingMode>('day');
  const [autoPreviewMode, setAutoPreviewMode] = useState<AutoPreviewMode>('orbit360');
  const [walkMode, setWalkMode] = useState<boolean>(false);
  const [danceMove, setDanceMove] = useState<DanceMoveId>('none');
  const [walkPrompt, setWalkPrompt] = useState<WalkActionPrompt | null>(null);
  const [walkBanner, setWalkBanner] = useState<string | null>(null);
  const [goldenAuraActive, setGoldenAuraActive] = useState<boolean>(false);
  const [musicEnabled, setMusicEnabled] = useState<boolean>(true);
  const [resetToken, setResetToken] = useState<number>(0);
  const [webglError, setWebglError] = useState<string | null>(null);

  const musicPlayerRef = useRef<CampusMusicPlayer | null>(null);
  const walkInputRef = useRef<WalkInputState>({
    joyX: 0,
    joyY: 0,
    mobileSprint: false,
    jumpBufferedUntil: 0,
    actionTrigger: 0,
  });

  const selectedLocation = useMemo(
    () => CAMPUS_LOCATIONS.find((l) => l.id === selectedId) ?? null,
    [selectedId]
  );



  // Initialize default-on ambient music player + unlock safely on first browser gesture
  useEffect(() => {
    const player = new CampusMusicPlayer();
    musicPlayerRef.current = player;
    player.start(true);

    const handleGesture = () => {
      player.unlockFromGesture();
    };
    window.addEventListener('pointerdown', handleGesture, { passive: true });
    window.addEventListener('keydown', handleGesture, { passive: true });
    window.addEventListener('touchstart', handleGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
      player.dispose();
      musicPlayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    musicPlayerRef.current?.setEnabled(musicEnabled);
  }, [musicEnabled]);

  const handleResetOverview = useCallback(() => {
    setWalkMode(false);
    setDanceMove('none');
    setAutoPreviewMode('off');
    setSelectedId(null);
    setResetToken((prev) => prev + 1);
  }, []);

  const handleManualSelect = useCallback((id: string | null) => {
    if (id) {
      setWalkMode(false);
      setDanceMove('none');
    }
    setAutoPreviewMode('off');
    setSelectedId(id);
  }, []);

  const handleToggleOrbit360 = useCallback(() => {
    setWalkMode(false);
    setDanceMove('none');
    setAutoPreviewMode((prev) => {
      if (prev === 'orbit360') return 'off';
      setSelectedId(null);
      return 'orbit360';
    });
  }, []);

  const handleEnterWalkMode = useCallback(() => {
    setAutoPreviewMode('off');
    setSelectedId(null);
    setWalkMode(true);
  }, []);

  const handleToggleWalkMode = useCallback(() => {
    setWalkMode((prev) => {
      const next = !prev;
      if (next) {
        setAutoPreviewMode('off');
        setSelectedId(null);
      } else {
        setDanceMove('none');
      }
      return next;
    });
  }, []);

  const handleSelectDanceMove = useCallback((move: DanceMoveId) => {
    if (move === 'none') {
      setDanceMove('none');
      return;
    }
    setAutoPreviewMode('off');
    setSelectedId(null);
    setWalkMode(true);
    setDanceMove((prev) => (prev === move ? 'none' : move));
  }, []);

  const handleCycleDance = useCallback(() => {
    setAutoPreviewMode('off');
    setSelectedId(null);
    setWalkMode(true);
    setDanceMove((prev) => {
      if (prev === 'none') return DANCE_MOVES[0].id;
      const idx = DANCE_MOVES.findIndex((m) => m.id === prev);
      if (idx < 0 || idx === DANCE_MOVES.length - 1) return 'none';
      return DANCE_MOVES[idx + 1].id;
    });
  }, []);

  const handleStopAutoPreview = useCallback(() => {
    setAutoPreviewMode('off');
  }, []);

  const handleChangeLighting = useCallback((mode: LightingMode) => {
    setLightingMode(mode);
  }, []);

  const handleChangeLabelMode = useCallback((mode: LabelMode) => {
    setLabelMode(mode);
  }, []);

  const handleToggleMusic = useCallback(() => {
    setMusicEnabled((prev) => !prev);
  }, []);

  const handleTriggerWalkAction = useCallback(() => {
    walkInputRef.current.actionTrigger += 1;
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'm' || e.key === 'M' || e.key === 'ม') {
        setMusicEnabled((prev) => !prev);
      } else if (e.key === 'g' || e.key === 'G' || e.key === 'เ') {
        handleCycleDance();
      } else if (e.key === 'Escape') {
        setWalkMode(false);
        setDanceMove('none');
        setAutoPreviewMode('off');
        setSelectedId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCycleDance]);

  const bgClass =
    lightingMode === 'night'
      ? 'bg-slate-950'
      : lightingMode === 'evening'
        ? 'bg-orange-100'
        : 'bg-sky-100';

  return (
    <main className={`relative h-[100dvh] w-screen overflow-hidden ${bgClass}`}>
      {webglError ? (
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="max-w-md rounded-2xl border border-white/15 bg-[#090e1a]/95 p-6 text-center shadow-2xl">
            <h1 className="font-display text-lg font-bold text-white">โรงเรียนนางรอง — แผนที่ 3 มิติ</h1>
            <p className="mt-2 text-sm text-slate-300">{webglError}</p>
          </div>
        </div>
      ) : (
        <>
          <SchoolMapCanvas
            selectedId={selectedId}
            labelMode={labelMode}
            lightingMode={lightingMode}
            autoPreviewMode={autoPreviewMode}
            walkMode={walkMode}
            danceMove={danceMove}
            walkInputRef={walkInputRef}
            resetToken={resetToken}
            onSelectLocation={handleManualSelect}
            onStopAutoPreview={handleStopAutoPreview}
            onEnterWalkMode={handleEnterWalkMode}
            onDanceMoveChange={setDanceMove}
            onWalkPromptChange={setWalkPrompt}
            onWalkBannerChange={setWalkBanner}
            onGoldenAuraChange={setGoldenAuraActive}
            onWebglError={setWebglError}
          />
          <HudOverlay
            selectedLocation={selectedLocation}
            labelMode={labelMode}
            lightingMode={lightingMode}
            autoPreviewMode={autoPreviewMode}
            walkMode={walkMode}
            danceMove={danceMove}
            walkPrompt={walkPrompt}
            walkBanner={walkBanner}
            goldenAuraActive={goldenAuraActive}
            musicEnabled={musicEnabled}
            onSelectLocation={handleManualSelect}
            onChangeLabelMode={handleChangeLabelMode}
            onChangeLighting={handleChangeLighting}
            onToggleOrbit360={handleToggleOrbit360}
            onToggleWalkMode={handleToggleWalkMode}
            onSelectDanceMove={handleSelectDanceMove}
            onTriggerWalkAction={handleTriggerWalkAction}
            onToggleMusic={handleToggleMusic}
            onResetOverview={handleResetOverview}
          />
          <MobileWalkControls
            walkMode={walkMode}
            danceMove={danceMove}
            onCycleDance={handleCycleDance}
            walkInputRef={walkInputRef}
            walkPrompt={walkPrompt}
          />
        </>
      )}
    </main>
  );
}

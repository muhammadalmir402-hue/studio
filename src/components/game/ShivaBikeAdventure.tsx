'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MenuScreen } from './MenuScreen';
import { GarageScreen } from './GarageScreen';
import { MissionsScreen } from './MissionsScreen';
import { GameScreen } from './GameScreen';
import { AIOpponentScreen } from './AIOpponentScreen';

export function ShivaBikeAdventure() {
  const [screen, setScreen] = useState('menu');

  const renderScreen = () => {
    switch (screen) {
      case 'menu':
        return <MenuScreen setScreen={setScreen} />;
      case 'garage':
        return <GarageScreen setScreen={setScreen} />;
      case 'missions':
        return <MissionsScreen setScreen={setScreen} />;
      case 'game':
        return <GameScreen setScreen={setScreen} />;
      case 'ai_opponent':
        return <AIOpponentScreen setScreen={setScreen} />;
      default:
        return <MenuScreen setScreen={setScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-background flex items-center justify-center text-white p-6 overflow-hidden">
      <AnimatePresence mode="wait">{renderScreen()}</AnimatePresence>
    </div>
  );
}

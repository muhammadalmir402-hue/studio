'use client';

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

type GameScreenProps = {
  setScreen: (screen: string) => void;
};

export const GameScreen: FC<GameScreenProps> = ({ setScreen }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="w-full h-full flex flex-col items-center justify-center text-center space-y-4"
  >
    <h2 className="text-3xl font-headline font-bold text-accent drop-shadow-lg">
      🏙️ Exploring Shiva's City...
    </h2>
    <p className="text-foreground/80">
      Bike ride, villains, and adventure coming soon!
    </p>
    <Button
      className="mt-6"
      variant="outline"
      onClick={() => setScreen('menu')}
    >
      Exit to Menu
    </Button>
  </motion.div>
);

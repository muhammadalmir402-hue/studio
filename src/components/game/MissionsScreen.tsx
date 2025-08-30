'use client';

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowLeft, Target } from 'lucide-react';

type MissionsScreenProps = {
  setScreen: (screen: string) => void;
};

const missions = [
  '🚨 Stop Villain’s Escape',
  '🏁 Bike Race Challenge',
  '🛡️ Protect the City',
];

export const MissionsScreen: FC<MissionsScreenProps> = ({ setScreen }) => (
  <motion.div
    initial={{ opacity: 0, x: -100 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 100 }}
  >
    <Card className="bg-card/50 backdrop-blur-sm border-primary/50 text-center p-6 max-w-md text-white shadow-lg shadow-primary/20">
      <CardHeader>
        <div className="flex justify-center items-center mb-4">
          <Target className="w-12 h-12 text-accent" />
        </div>
        <CardTitle className="font-headline text-3xl">Missions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ul className="text-left space-y-3 text-lg text-foreground/90">
          {missions.map((mission, index) => (
            <li key={index} className="pl-2 border-l-2 border-accent/50">{mission}</li>
          ))}
        </ul>
        <Button
          variant="ghost"
          onClick={() => setScreen('menu')}
          className="w-full flex items-center gap-2 text-foreground/70 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Menu
        </Button>
      </CardContent>
    </Card>
  </motion.div>
);

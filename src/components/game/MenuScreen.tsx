'use client';

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Play, Bike, Target, Map } from 'lucide-react';

type MenuScreenProps = {
  setScreen: (screen: string) => void;
};

const buttonVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
    },
  }),
};

export const MenuScreen: FC<MenuScreenProps> = ({ setScreen }) => {
  const menuItems = [
    {
      label: 'Start Game',
      screen: 'game',
      icon: Play,
      variant: 'default',
      className: 'bg-accent text-accent-foreground hover:bg-accent/90',
    },
    {
      label: 'AI Opponent',
      screen: 'ai_opponent',
      icon: Map,
      variant: 'outline',
    },
    { label: 'Garage', screen: 'garage', icon: Bike, variant: 'outline' },
    {
      label: 'Missions',
      screen: 'missions',
      icon: Target,
      variant: 'outline',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-8"
    >
      <div className="space-y-2">
        <h1 className="text-5xl font-headline font-bold drop-shadow-lg text-white">
          🚴‍♂️ Shiva Bike Adventure
        </h1>
        <p className="text-lg text-foreground/70">
          Adventure • Bike Chase • Missions
        </p>
      </div>

      <div className="space-y-4">
        {menuItems.map((item, i) => (
          <motion.div
            key={item.screen}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={buttonVariants}
          >
            <Button
              className={`w-56 text-lg py-6 ${item.className || ''}`}
              variant={item.variant as any}
              onClick={() => setScreen(item.screen)}
            >
              <item.icon className="mr-2" /> {item.label}
            </Button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

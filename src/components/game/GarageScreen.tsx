'use client';

import type { FC } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Wrench } from 'lucide-react';

type GarageScreenProps = {
  setScreen: (screen: string) => void;
};

export const GarageScreen: FC<GarageScreenProps> = ({ setScreen }) => (
  <motion.div
    initial={{ opacity: 0, x: -100 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 100 }}
  >
    <Card className="bg-card/50 backdrop-blur-sm border-primary/50 text-center p-6 max-w-md text-white shadow-lg shadow-primary/20">
      <CardHeader>
        <div className="flex justify-center items-center mb-4">
            <Wrench className="w-12 h-12 text-accent" />
        </div>
        <CardTitle className="font-headline text-3xl">Shiva's Garage</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-foreground/80">
          Upgrade your bike speed, handling, and looks.
        </p>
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

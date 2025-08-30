'use client';

import { useState, type FC } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Loader2, Route } from 'lucide-react';
import { generateOpponentAction } from '@/app/actions/generate-opponent';
import type { GenerateAiOpponentOutput } from '@/ai/flows/generate-ai-opponent';

type AIOpponentScreenProps = {
  setScreen: (screen: string) => void;
};

export const AIOpponentScreen: FC<AIOpponentScreenProps> = ({ setScreen }) => {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>(
    'medium'
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateAiOpponentOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    const { data, error } = await generateOpponentAction({ difficulty });
    if (error) {
      setError(error);
    } else {
      setResult(data);
    }
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="w-full max-w-lg"
    >
      <Card className="bg-card/50 backdrop-blur-sm border-primary/50 text-white shadow-lg shadow-primary/20">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <Route className="w-12 h-12 text-accent" />
          </div>
          <CardTitle className="font-headline text-3xl">
            Generate AI Opponent
          </CardTitle>
          <CardDescription className="text-foreground/80">
            Select a difficulty to create a unique opponent and a custom race
            route.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!result && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="difficulty-select"
                  className="block text-sm font-medium mb-2 text-foreground/80"
                >
                  Difficulty Level
                </label>
                <Select
                  value={difficulty}
                  onValueChange={(value) =>
                    setDifficulty(value as 'easy' | 'medium' | 'hard')
                  }
                >
                  <SelectTrigger
                    id="difficulty-select"
                    className="w-full bg-background/50 border-primary/30"
                  >
                    <SelectValue placeholder="Select difficulty" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Easy</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="hard">Hard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full text-lg py-6 bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {loading ? (
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                ) : (
                  'Generate'
                )}
              </Button>
            </div>
          )}

          {error && <p className="text-destructive text-center">{error}</p>}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 text-left p-4 rounded-lg bg-background/30"
            >
              <div>
                <h3 className="font-headline text-xl text-accent mb-2">
                  Opponent Details
                </h3>
                <p className="text-foreground/90">
                  {result.opponentDescription}
                </p>
              </div>
              <div>
                <h3 className="font-headline text-xl text-accent mb-2">
                  Recommended Route
                </h3>
                <p className="text-foreground/90">
                  {result.routeRecommendation}
                </p>
              </div>
              <Button
                onClick={() => setResult(null)}
                variant="outline"
                className="w-full"
              >
                Generate Another
              </Button>
            </motion.div>
          )}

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
};

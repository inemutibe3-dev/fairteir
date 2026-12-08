import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';

export type TrustTier = 'high' | 'medium' | 'low';

interface FairScaleContextType {
  score: number | null;
  tier: TrustTier | null;
  isLoading: boolean;
  error: string | null;
  fetchScore: (walletAddress: string) => Promise<void>;
  resetScore: () => void;
  isJudgeMode: boolean;
  toggleJudgeMode: () => void;
}

const FairScaleContext = createContext<FairScaleContextType | undefined>(undefined);

export const getTier = (score: number): TrustTier => {
  if (score >= 80) return 'high';
  if (score >= 41) return 'medium';
  return 'low';
};

export const getTierColor = (tier: TrustTier) => {
  switch (tier) {
    case 'high':
      return 'neon-green';
    case 'medium':
      return 'neon-gold';
    case 'low':
      return 'neon-red';
  }
};

export const getTierLabel = (tier: TrustTier) => {
  switch (tier) {
    case 'high':
      return 'Verified Trust';
    case 'medium':
      return 'Emerging Trust';
    case 'low':
      return 'High Risk';
  }
};

interface FairScaleProviderProps {
  children: ReactNode;
}

export const FairScaleProvider = ({ children }: FairScaleProviderProps) => {
  const [realScore, setRealScore] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isJudgeMode, setIsJudgeMode] = useState(false);

  const score = isJudgeMode ? 92 : realScore;
  const tier = score !== null ? getTier(score) : null;

  const fetchScore = useCallback(async (walletAddress: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      console.log(`Fetching real FairScale score for: ${walletAddress}`);
      
      // Call the Supabase Edge Function with wallet address
      const response = await fetch(
        `https://tzsppkhgftjxibristfl.supabase.co/functions/v1/fetch-fairscore?address=${walletAddress}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const scoreData = await response.json();
      console.log('FairScale score received:', scoreData);
      
      setRealScore(scoreData.score);
    } catch (err) {
      console.error('Error fetching FairScale score:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch score');
      // On error, set score to 0 to show the zero-state UI
      setRealScore(0);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetScore = useCallback(() => {
    setRealScore(null);
    setIsLoading(false);
    setError(null);
    setIsJudgeMode(false);
  }, []);

  const toggleJudgeMode = useCallback(() => {
    setIsJudgeMode(prev => !prev);
  }, []);

  return (
    <FairScaleContext.Provider
      value={{
        score,
        tier,
        isLoading,
        error,
        fetchScore,
        resetScore,
        isJudgeMode,
        toggleJudgeMode,
      }}
    >
      {children}
    </FairScaleContext.Provider>
  );
};

export const useFairScale = () => {
  const context = useContext(FairScaleContext);
  if (context === undefined) {
    throw new Error('useFairScale must be used within a FairScaleProvider');
  }
  return context;
};

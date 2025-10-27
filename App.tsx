import React, { useState, useCallback } from 'react';
import { generatePitchDeck } from './services/geminiService';
import type { DeckSlide } from './types';
import DeckDisplay from './components/DeckDisplay';
import SparklesIcon from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [idea, setIdea] = useState<string>('');
  const [deckContent, setDeckContent] = useState<DeckSlide[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateDeck = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setDeckContent(null);

    try {
      const generatedDeck = await generatePitchDeck(idea);
      setDeckContent(generatedDeck);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [idea, isLoading]);

  return (
    <div className="min-h-screen bg-cream text-charcoal-800 p-4 sm:p-6 md:p-8 font-sans">
      <main className="container mx-auto max-w-3xl py-12 md:py-20">
        <header className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-serif font-bold text-charcoal-900">
            Pitch Deck <span className="text-burgundy-800">Bulletizer</span>
          </h1>
          <p className="mt-4 text-lg text-charcoal-600 max-w-2xl mx-auto">
            Distill your business idea into a clear, compelling pitch deck outline.
          </p>
        </header>

        <form onSubmit={handleGenerateDeck} className="w-full mb-12 animate-fade-in" style={{ animationDelay: '200ms' }}>
          <div className="relative group">
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Describe your revolutionary idea... e.g., 'An app that uses AI to create personalized workout plans based on dietary preferences.'"
              className="w-full h-36 p-4 pt-5 bg-transparent border-b-2 border-charcoal-300 focus:border-burgundy-800 focus:outline-none focus:ring-0 transition-colors resize-none text-charcoal-800 placeholder-charcoal-500 text-base"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !idea.trim()}
              className="absolute bottom-3 right-3 flex items-center justify-center px-6 py-2 bg-charcoal-800 text-cream font-sans tracking-widest uppercase text-xs font-bold rounded-sm hover:bg-charcoal-900 disabled:bg-charcoal-300 disabled:cursor-not-allowed transition-all transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cream focus:ring-charcoal-800"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Crafting...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-4 h-4 mr-2" />
                  Craft Outline
                </>
              )}
            </button>
          </div>
        </form>

        <section>
          {error && (
            <div className="bg-burgundy-100 border border-burgundy-300 text-burgundy-900 px-4 py-3 rounded-md text-center animate-fade-in">
              <p><strong>Apologies:</strong> {error}</p>
            </div>
          )}

          {!isLoading && !deckContent && !error && (
            <div className="text-center text-charcoal-500 py-10 animate-fade-in">
              <p>Your outline will be crafted here.</p>
            </div>
          )}

          {deckContent && <DeckDisplay slides={deckContent} />}
        </section>
        
        <footer className="text-center mt-20 text-charcoal-500 text-xs tracking-wider">
            <p>A Founder's First Draft</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
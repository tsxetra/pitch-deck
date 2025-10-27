import React from 'react';
import type { DeckSlide } from '../types';
import SlideCard from './SlideCard';

interface DeckDisplayProps {
  slides: DeckSlide[];
}

const DeckDisplay: React.FC<DeckDisplayProps> = ({ slides }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-16">
      <h2 className="text-4xl font-serif text-center text-charcoal-900 mb-10 animate-fade-in">Your Pitch Outline</h2>
      <div className="space-y-8">
        {slides.map((slide, index) => (
          <SlideCard key={index} slide={slide} index={index} />
        ))}
      </div>
    </div>
  );
};

export default DeckDisplay;
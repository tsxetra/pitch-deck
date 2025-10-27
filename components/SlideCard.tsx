import React from 'react';
import type { DeckSlide } from '../types';
import BulletIcon from './icons/BulletIcon';

interface SlideCardProps {
  slide: DeckSlide;
  index: number;
}

const SlideCard: React.FC<SlideCardProps> = ({ slide, index }) => {
  return (
    <div 
      className="border-b border-charcoal-300/[0.5] pb-8 animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <h3 className="text-2xl md:text-3xl font-serif text-burgundy-800 mb-5">{`${index + 1}. ${slide.title}`}</h3>
      <ul className="space-y-3">
        {slide.bullets.map((bullet, i) => (
          <li key={i} className="flex items-start">
            <BulletIcon className="h-5 w-5 text-burgundy-700 mr-3 mt-1 flex-shrink-0" />
            <span className="text-charcoal-700 text-base md:text-lg">{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SlideCard;
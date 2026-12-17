import React from 'react';
import { motion } from 'motion/react';
import { STORIES_DATA, GENERAL_INFO } from '../data';
import { Language } from '../types';
import { Compass, Sparkles, Heart, Recycle, Flame, Cookie } from 'lucide-react';

interface StoryProps {
  language: Language;
}

export default function Story({ language }: StoryProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-amber-600" />;
      case 'Compass': return <Compass className="w-6 h-6 text-amber-600" />;
      case 'Heart': return <Heart className="w-6 h-6 text-amber-600" />;
      default: return <Sparkles className="w-6 h-6 text-amber-600" />;
    }
  };

  return (
    <section className="py-20 bg-amber-50/30 text-stone-900 border-t border-b border-stone-200" id="story_section">
      <div className="max-w-6xl mx-auto px-6" id="story_wrapper">
        
        {/* Intro Section Headline */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="story_header">
          <span className="text-xs font-mono tracking-widest text-amber-700 uppercase" id="story_kicker">
            {language === 'en' ? 'OUR PHILOSOPHY' : 'ONZE FILOSOFIE'}
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mt-2 tracking-tight" id="story_main_title">
            {language === 'en' ? 'The Poetry of Imperfection' : 'De Poëzie van de Imperfectie'}
          </h2>
          <div className="w-16 h-[2px] bg-amber-500 mx-auto mt-6" id="story_divider" />
        </div>

        {/* Narrative Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12" id="story_grid">
          {STORIES_DATA.map((story, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group flex flex-col justify-between bg-white border border-stone-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden"
              id={`story_card_${i}`}
            >
              {/* Subtle visual decoration (corner notch or rustic design) */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-amber-50/60 rounded-bl-full flex items-center justify-center transition-colors group-hover:bg-amber-100/80" id={`story_card_bg_${i}`}>
                {getIcon(story.icon)}
              </div>

              <div className="space-y-4" id={`story_content_${i}`}>
                <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider block" id={`story_subtitle_${i}`}>
                  {language === 'en' ? story.subtitleEn : story.subtitleNl}
                </span>
                <h3 className="text-xl font-serif text-stone-900 font-bold" id={`story_title_${i}`}>
                  {language === 'en' ? story.titleEn : story.titleNl}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600 font-sans" id={`story_text_${i}`}>
                  {language === 'en' ? story.contentEn : story.contentNl}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-stone-100 font-serif italic text-stone-500 text-sm" id={`story_quote_${i}`}>
                {language === 'en' ? story.taglineEn : story.taglineNl}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Deep Dive & Sustainability Block (Bento-style Split Layout) */}
        <div className="mt-16 grid md:grid-cols-12 gap-8 items-stretch" id="story_bento">
          
          {/* Humble & Beautiful - Circular Economy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 bg-stone-900 text-stone-100 p-8 md:p-12 rounded-3xl flex flex-col justify-between border border-stone-800 shadow-xl relative overflow-hidden"
            id="sustainability_card"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10" id="sustainability_icon_bg">
              <Recycle className="w-32 h-32" />
            </div>
            
            <div className="space-y-6 z-10" id="sustainability_content">
              <div className="flex items-center gap-3 text-amber-400" id="sustainability_badge">
                <Recycle className="w-5 h-5" />
                <span className="text-xs font-mono tracking-widest uppercase">
                  {language === 'en' ? 'CIRCULAR & CONSCIOUS' : 'CIRCULAIR & BEWUST'}
                </span>
              </div>
              <h3 className="text-2xl md:text-3.5xl font-serif font-bold text-white tracking-tight" id="sustainability_title">
                {language === 'en' ? 'Mismatched Cutlery, Real Soul' : 'Gekruist Bestek, Echte Ziel'}
              </h3>
              <p className="text-sm md:text-base text-stone-300 leading-relaxed font-sans" id="sustainability_text">
                {language === 'en' ? GENERAL_INFO.sustainabilityPolicyEn : GENERAL_INFO.sustainabilityPolicyNl}
              </p>
            </div>

            <div className="mt-8 md:mt-12 text-xs font-mono text-stone-400 border-t border-stone-800 pt-4" id="sustainability_footer">
              {language === 'en' ? '• FINDING BEAUTY IN LIVED RELATIONSHIPS' : '• SCHOONHEID VINDEN IN GELEEFD LEVEN'}
            </div>
          </motion.div>

          {/* Italian with an Accent - Culinary Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 bg-amber-100 text-stone-900 p-8 md:p-12 rounded-3xl flex flex-col justify-between border border-amber-200 shadow-inner"
            id="culinary_card"
          >
            <div className="space-y-6" id="culinary_content">
              <div className="flex items-center gap-3 text-red-800" id="culinary_badge">
                <Flame className="w-5 h-5 animate-pulse" />
                <span className="text-xs font-mono tracking-widest uppercase text-red-800">
                  {language === 'en' ? 'CULINARY ACCENT' : 'CULINAIR ACCENT'}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 tracking-tight" id="culinary_title">
                {language === 'en' ? 'Italian with a Foreign Accent' : 'Italiaans met een Buitenlands Accent'}
              </h3>
              <p className="text-sm leading-relaxed text-stone-700 font-sans" id="culinary_text">
                {language === 'en' ? (
                  "Our food is Italian, shaped by years spent away from home, by encounters, influences, and new perspectives. Each dish is born from memory, travel, and curiosity. They represent the delicious transition of who we are today."
                ) : (
                  "Ons eten is Italiaans, gevormd door de jaren die we van huis hebben doorgebracht, door ontmoetingen, invloeden en nieuwe perspectieven. Elk gerecht is geboren uit herinnering, reizen en nieuwsgierigheid."
                )}
              </p>
            </div>

            <div className="mt-8 text-sm font-sans flex items-center gap-2 text-stone-700 italic border-t border-amber-200/60 pt-4" id="culinary_signature">
              <Cookie className="w-4 h-4 text-amber-700" />
              <span>
                {language === 'en' ? 'Curated by Chef Giulio & Team' : 'Samengesteld door Chef Giulio & Team'}
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

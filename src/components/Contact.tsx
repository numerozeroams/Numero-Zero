import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GENERAL_INFO } from '../data';
import { Language } from '../types';
import { MapPin, Mail, Instagram, Clock, Phone, Music, Flame, ExternalLink, Sparkles } from 'lucide-react';

interface ContactProps {
  language: Language;
}

export default function Contact({ language }: ContactProps) {
  const [lyricsStep, setLyricsStep] = useState(0);
  const [spawnedNotes, setSpawnedNotes] = useState<Array<{ id: number; char: string; left: number }>>([]);
  const [noteCounter, setNoteCounter] = useState(0);

  // Famous Vinicius de Moraes / Sergio Endrigo song about the house at number zero:
  const songLyrics = [
    { en: "It was a very beautiful house, without a ceiling, without a kitchen...", it: "Era una casa molto carina, senza soffitto, senza cucina..." },
    { en: "Nobody could go inside, because there was no floor in there...", it: "Non si poteva entrare dentro, perché non c'era il pavimento..." },
    { en: "Nobody could go to bed in the house, because there was no roof or bed...", it: "Non si poteva andare a letto, perché in quella casa non c'era il tetto..." },
    { en: "Nobody could make water in there, because there was no vessel or chamber...", it: "Non si poteva fare la pipì, perché non c'era il vasino lì..." },
    { en: "But it was made with beautiful art, at Number Zero on the Street of Fools...", it: "Ma era bella, bella davvero, in Via dei Matti, Numero Zero..." }
  ];

  const handleNextLys = () => {
    setLyricsStep((prev) => (prev + 1) % songLyrics.length);
    
    // Spawn a beautiful floating musical note
    const notes = ['♫', '♬', '♪', '♩', '🎶', '♥', '✨'];
    const randomNote = notes[Math.floor(Math.random() * notes.length)];
    const randomLeft = Math.floor(Math.random() * 80) + 10; // 10% to 90%
    setSpawnedNotes((prev) => [...prev, { id: noteCounter, char: randomNote, left: randomLeft }]);
    setNoteCounter((prev) => prev + 1);

    // Prune note after 3 seconds
    setTimeout(() => {
      setSpawnedNotes((prev) => prev.filter((n) => n.id !== noteCounter));
    }, 3000);
  };

  return (
    <footer className="bg-stone-950 text-stone-100 py-24 border-t border-stone-900 scroll-mt-10" id="contact">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12" id="contact_wrapper">
        
        {/* Left Column: Direct Location & Contact card */}
        <div className="md:col-span-4 space-y-8" id="contact_vitals_panel">
          <div className="space-y-3" id="contact_brand">
            <h3 className="font-serif text-3xl font-bold tracking-tight text-white inline-flex items-center gap-2">
              <span>Numero Zero</span>
              <span className="text-amber-500 font-sans italic text-sm font-semibold">AMS</span>
            </h3>
            <p className="text-stone-400 font-sans text-xs md:text-sm leading-relaxed">
              {language === 'en' 
                ? 'An authentic Italian bistrot nestled in Amsterdam East, weaving organic traditions with contemporary curiosity.' 
                : 'Een authentieke Italiaanse bistro in Amsterdam Oost, waar biologische tradities samensmelten met nieuwsgierigheid.'}
            </p>
          </div>

          <div className="space-y-4 text-xs md:text-sm text-stone-300" id="contact_details_stack">
            
            {/* Map Address */}
            <div className="flex gap-3 leading-normal" id="c_addr">
              <MapPin className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <strong className="text-white block font-serif">{language === 'en' ? 'Address' : 'Adres'}</strong>
                <a 
                  href="https://maps.google.com/?q=Hogeweg+40h,+1098+CD+Amsterdam" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 font-sans mt-0.5 inline-flex items-center gap-1 group"
                >
                  <span>{GENERAL_INFO.address}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-3 leading-normal" id="c_hours">
              <Clock className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <strong className="text-white block font-serif">{language === 'en' ? 'Hours' : 'Openingstijden'}</strong>
                <p className="font-sans text-stone-400 mt-0.5">
                  {language === 'en' ? 'Everyday' : 'Elke Dag'}: <strong className="font-mono text-stone-200">{GENERAL_INFO.openingHours[0].hours}</strong>
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3 leading-normal" id="c_email">
              <Mail className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <strong className="text-white block font-serif">Email</strong>
                <a href={`mailto:${GENERAL_INFO.email}`} className="font-sans hover:text-amber-400 text-stone-400 mt-0.5 block">
                  {GENERAL_INFO.email}
                </a>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex gap-3 leading-normal" id="c_instagram">
              <Instagram className="w-5 h-5 text-amber-500 shrink-0" />
              <div>
                <strong className="text-white block font-serif">Instagram</strong>
                <a 
                  href={GENERAL_INFO.instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-sans hover:text-amber-400 text-stone-400 mt-0.5 block"
                >
                  @{GENERAL_INFO.instagram}
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Center Column: Interactive Map Widget */}
        <div className="md:col-span-5" id="contact_map_panel">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-4 h-72 relative overflow-hidden shadow-2xl flex flex-col justify-between" id="map_box">
            
            {/* Elegant Custom Minimalist Map Illustration representing Hogeweg 40h, Amsterdam */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" id="map_visual">
              {/* Grid Lines resembling city block */}
              <div className="absolute top-1/3 left-0 w-full h-[1px] bg-stone-500" />
              <div className="absolute top-2/3 left-0 w-full h-[1px] bg-stone-500" />
              <div className="absolute top-0 left-1/3 w-[1px] h-full bg-stone-500" />
              <div className="absolute top-0 left-2/3 w-[1px] h-full bg-stone-500" />
              {/* Diagonals resembling canals */}
              <div className="absolute top-10 left-10 w-44 h-44 rounded-full border border-stone-500 border-dashed" />
              {/* Flashing target locator */}
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.4, 0.8] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute top-[45%] left-[55%] w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/20" 
              />
              <div className="absolute top-[45%] left-[55%] w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600 border border-stone-950" />
            </div>

            {/* Amsterdam Canal block description tag */}
            <div className="z-10 bg-stone-950/90 border border-stone-800/80 p-3 rounded-xl max-w-xs text-xs space-y-1 backdrop-blur" id="map_tag">
              <span className="font-bold text-white block font-serif">Amsterdam East (Middenmeer)</span>
              <p className="text-stone-400 font-sans text-[10px] leading-normal">
                {language === 'en' 
                  ? 'Quiet neighborhood near Science Park, flanked by cozy organic bakeries and beautiful trees.' 
                  : 'Gezellige rustige wijk nabij Frankendael, omringd door karakteristieke herenhuizen.'}
              </p>
            </div>

            <div className="z-10 flex justify-between items-center bg-stone-950/80 p-2.5 rounded-xl border border-stone-800/60 backdrop-blur w-full" id="map_action_bar">
              <div className="text-[10px] font-mono text-stone-400">Hogeweg 40h • CD 1098</div>
              <a
                href="https://maps.apple.com/?address=Hogeweg%2040h,%201098%20CD%20Amsterdam"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors shrink-0"
                id="view_directions_btn"
              >
                {language === 'en' ? 'Get Directions' : 'Routebeschrijving'}
              </a>
            </div>

          </div>
        </div>

        {/* Right Column: Interactive Singing Grandmother's lyric box */}
        <div className="md:col-span-3 space-y-4" id="contact_easteregg_panel">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 relative overflow-hidden flex flex-col justify-between min-h-72 shadow-lg" id="lyrics_card">
            
            {/* Particle floating musical notes */}
            {spawnedNotes.map((note) => (
              <motion.span
                key={note.id}
                initial={{ opacity: 0, y: 150, x: 0, scale: 0.8 }}
                animate={{ opacity: [0, 1, 0], y: -50, x: [0, (Math.random() - 0.5) * 60, 0], scale: 1.2 }}
                transition={{ duration: 2.5, ease: "easeOut" }}
                style={{ left: `${note.left}%` }}
                className="absolute text-amber-400 font-bold select-none pointer-events-none text-base"
              >
                {note.char}
              </motion.span>
            ))}

            <div className="space-y-3 z-10" id="lyrics_headers">
              <div className="flex gap-2 items-center text-amber-500" id="ly_badge_wrap">
                <Music className="w-4 h-4 animate-bounce" />
                <span className="text-[10px] font-mono tracking-widest uppercase font-bold">
                  {language === 'en' ? 'CHILDHOOD SONG' : 'KINDERSYNTH'}
                </span>
              </div>
              <h4 className="font-serif font-bold text-stone-100 text-sm">
                {language === 'en' ? "My Nonna's Mad House" : "De Gekke Huis van Oma"}
              </h4>
              <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
                {language === 'en'
                  ? "At number zero stood a beautiful, crazy house our Nonna sang of. Tap to sing step-by-step!"
                  : "Op nummer nul stond een prachtig, gek huisje waar oma over zong. Tap mee om te zingen!"}
              </p>
            </div>

            {/* Lyric segment display */}
            <div className="bg-stone-950/80 rounded-xl p-3 border border-stone-850/80 min-h-24 flex items-center justify-center text-center z-10" id="lyrics_screen">
              <AnimatePresence mode="wait">
                <motion.div
                  key={lyricsStep}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-1.5"
                  id={`lyrics_text_block_${lyricsStep}`}
                >
                  <p className="text-xs text-amber-400 font-serif italic leading-snug font-bold">
                    "{songLyrics[lyricsStep].it}"
                  </p>
                  <p className="text-[9px] text-stone-500 font-sans leading-normal">
                    {songLyrics[lyricsStep].en}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={handleNextLys}
              className="w-full py-2 bg-stone-800 hover:bg-stone-700 hover:text-white transition-colors border border-stone-750 text-stone-300 rounded-lg text-xs font-mono font-bold mt-3 cursor-pointer flex items-center justify-center gap-1.5"
              id="lyrics_trigger_btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{language === 'en' ? 'Sing Next Line' : 'Volgende Regel'}</span>
            </button>

          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 mt-16 pt-8 border-t border-stone-900 flex flex-col sm:flex-row justify-between items-center text-[11px] text-stone-500 font-mono gap-4" id="footer_credit_row">
        <div id="reserved_notice">© {new Date().getFullYear()} Numero Zero Amsterdam. {language === 'en' ? 'All rights reserved.' : 'Alle rechten voorbehouden.'}</div>
        <div className="flex gap-4" id="footer_terms">
          <span>{language === 'en' ? 'INTENTIONAL IMPERFECTION' : 'BEWUSTE IMPERFECTIE'}</span>
          <span>•</span>
          <span>{language === 'en' ? 'ITALIAN WITH AN ACCENT' : 'ITALIAANS MET ACCENT'}</span>
        </div>
      </div>
    </footer>
  );
}

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem, Language } from '../types';
import { Compass, Sparkles, Smile, Flame, ArrowRight, RotateCcw, Heart, Ticket } from 'lucide-react';

interface ChefTableProps {
  language: Language;
}

interface MoodOption {
  id: string;
  nameEn: string;
  nameNl: string;
  emoji: string;
  bgGrad: string;
}

interface FlavorOption {
  id: string;
  nameEn: string;
  nameNl: string;
}

export default function ChefTable({ language }: ChefTableProps) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState<string | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);

  // Modality options
  const moods: MoodOption[] = [
    { id: 'cozy', nameEn: 'Warm & Romantically Cozy', nameNl: 'Warm & Romantisch', emoji: '🕯️', bgGrad: 'from-amber-50 to-orange-100' },
    { id: 'light', nameEn: 'Fresh, Crisp & Livelily Social', nameNl: 'Fris, Krokant & Sociaal', emoji: '🌿', bgGrad: 'from-emerald-50 to-teal-50' },
    { id: 'curious', nameEn: 'Exotic & Adventurously Curious', nameNl: 'Exotisch & Avontuurlijk', emoji: '🗺️', bgGrad: 'from-sky-50 to-indigo-50' },
    { id: 'bold', nameEn: 'Rich, Celebrating & Indulgent', nameNl: 'Rijk, Feestelijk & Riant', emoji: '🥂', bgGrad: 'from-rose-50 to-pink-50' }
  ];

  const flavors: FlavorOption[] = [
    { id: 'earthy', nameEn: 'Earthy Mushrooms, Herbs & Hazelnuts', nameNl: 'Aardse Paddenstoelen & Hazelnoten' },
    { id: 'seafood', nameEn: 'Saline Seafood, Citrus & Zesty Lemon', nameNl: 'Zilte Zeevruchten & Citrus' },
    { id: 'savory', nameEn: 'Savoury Slow-Cooked Meats & Truffles', nameNl: 'Hartig Gegaard Vlees & Truffels' },
    { id: 'veggie', nameEn: 'Vegetable-Forward, Miso & Charred Glazes', nameNl: 'Groentenrijk & Miso-glazuur' }
  ];

  // Dynamic matching recipe
  const recommendation = useMemo(() => {
    if (!selectedMood || !selectedFlavor) return null;

    let snackId = 'cracker_ai_funghi';
    let mainId = 'risotto_tartufo';
    let dessertId = 'tirami_new';
    let wineId = 'derthona';
    let explanationEn = '';
    let explanationNl = '';

    // Advanced heuristics based on combinations
    if (selectedFlavor === 'earthy') {
      snackId = 'cracker_ai_funghi';
      mainId = 'tartelletta_ai_funghi'; // or risotto_tartufo
      dessertId = 'arancia_rossa_sorbet';
      wineId = 'le_canon_rouge';
      explanationEn = "We pair the earthy wild forest aromas of hand-foraged mushrooms with a sulfite-free, lively red Syrah from the Rhône. This creates a deep, rustic, and incredibly grounding gastronomic dialogue.";
      explanationNl = "We combineren de aardse bospaddenstoelenaroma's met een ongefilterde, levendige rode Syrah uit de Rhône. Dit zorgt voor een diepe, rustieke en gegronde culinaire dialoog.";
    } else if (selectedFlavor === 'seafood') {
      snackId = 'bella_di_cerignola';
      mainId = 'ceviche_orata';
      dessertId = 'arancia_rossa_sorbet';
      wineId = 'nu_litr_orange';
      explanationEn = "A dazzling seaside escape. The citrus-cured Sea Bream is balanced by the tannic structures and orange-blossom salinity of skin-contact Falanghina. Finished with blood orange sorbet.";
      explanationNl = "Een zinderende ontsnapping aan zee. De ceviche van zeebrasem wordt perfect aangevuld door de tannines en ziltigheid van oranje Falanghina, afgesloten met bloedsinaasappelsorbet.";
    } else if (selectedFlavor === 'savory') {
      snackId = 'crocchetta_crudo';
      mainId = 'guancia_vitello';
      dessertId = 'tirami_new';
      wineId = 'concerto_de_venise';
      explanationEn = "An indulgence of deep time. Crisp parmaham croquettes lead into delicate 12-hour braised veal cheek, matched with natural icon Jean-Pierre Robinot's Cabernet Franc pour. Absolutely majestic.";
      explanationNl = "Een uiting van geduld en toewijding. Krokante hamkroketjes gevolgd door runderwang die 12 uur gegaard is. Gecombineerd met een legendarische Cabernet Franc van Robinot.";
    } else { // veggie
      snackId = 'giardiniera';
      mainId = 'cavolfiore_puttanesca'; // or sedano_rapa
      dessertId = 'tirami_new';
      wineId = 'emagliole';
      explanationEn = "A vegetable-driven masterclass. Fire-roasted cauliflower glazed in an intense puttanesca sauce matches with volcanic Campanian white wine grown in Vesuvius ash. Intensely smoky and mineral.";
      explanationNl = "Een culinaire lofzang op groenten. Geroosterde bloemkool in pittige puttanescasaus gecombineerd met een vulkanische witte wijn van de Vesuvius. Rokerig en mineraal.";
    }

    // Adjust specific items if mood matches
    if (selectedMood === 'light' && selectedFlavor !== 'seafood') {
      mainId = 'sedano_rapa';
      wineId = 'nu_litr_white';
    } else if (selectedMood === 'bold') {
      mainId = 'polpo_lardo';
      wineId = 'concerto_montreal';
    }

    const snack = MENU_ITEMS.find(m => m.id === snackId);
    const main = MENU_ITEMS.find(m => m.id === mainId);
    const dessert = MENU_ITEMS.find(m => m.id === dessertId);
    const wine = MENU_ITEMS.find(m => m.id === wineId);

    return {
      snack,
      main,
      dessert,
      wine,
      explanationEn,
      explanationNl
    };
  }, [selectedMood, selectedFlavor]);

  const handleCalculate = () => {
    setIsCalculated(true);
  };

  const handleReset = () => {
    setSelectedMood(null);
    setSelectedFlavor(null);
    setIsCalculated(false);
  };

  return (
    <section className="py-20 bg-stone-900 text-stone-100 relative overflow-hidden" id="chefs-table">
      {/* Abstract warm lights decoration */}
      <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-amber-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-rose-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10" id="chef_table_container">
        
        {/* Title Group */}
        <div className="text-center max-w-xl mx-auto mb-16" id="chef_table_header">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-mono tracking-widest uppercase mb-4" id="chef_badge">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>{language === 'en' ? 'CHEF’S PAIRING EXPERIENCE' : 'CHEF’S PAILING ERVARING'}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-white tracking-tight" id="chef_title">
            {language === 'en' ? 'The Table of Zero' : 'De Tafel van Nul'}
          </h2>
          <p className="text-stone-400 font-sans text-sm mt-3" id="chef_subtitle">
            {language === 'en' 
              ? 'Tell our Chef Giulio about your current mood, and let us compose your perfect bespoke modern Italian multi-course bistrot meal.' 
              : 'Vertel onze Chef Giulio over uw stemming en laat ons uw ideale op maat gemaakte Italiaanse gangenmenu samenstellen.'}
          </p>
        </div>

        {/* Dual Setup Interactive Board */}
        <AnimatePresence mode="wait">
          {!isCalculated ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12 bg-stone-950/40 border border-stone-800 p-8 md:p-12 rounded-3xl backdrop-blur-md"
              id="chef_interactive_setup"
            >
              {/* Step 1: Mood */}
              <div className="space-y-4" id="step_mood">
                <div className="flex gap-3 items-center" id="mood_header">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">1</span>
                  <h3 className="text-lg md:text-xl font-serif text-white font-semibold">
                    {language === 'en' ? 'Select your current mood vibes:' : 'Kies uw stemming vanavond:'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" id="mood_grid">
                  {moods.map((m) => {
                    const isSelected = selectedMood === m.id;
                    return (
                      <button
                        key={m.id}
                        onClick={() => setSelectedMood(m.id)}
                        className={`text-left p-5 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between h-36 cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500 text-stone-950 border-amber-400 shadow-lg shadow-amber-500/10'
                            : 'bg-stone-900/60 text-stone-300 border-stone-800 hover:border-stone-600 hover:bg-stone-900'
                        }`}
                        id={`mood_btn_${m.id}`}
                      >
                        <span className="text-3xl filter drop-shadow" id={`mood_pic_${m.id}`}>{m.emoji}</span>
                        <span className="font-serif text-sm font-bold block mt-4 leading-tight group-hover:underline" id={`mood_name_${m.id}`}>
                          {language === 'en' ? m.nameEn : m.nameNl}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Flavor */}
              <div className="space-y-4" id="step_flavor">
                <div className="flex gap-3 items-center" id="flavor_header">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono text-xs font-bold">2</span>
                  <h3 className="text-lg md:text-xl font-serif text-white font-semibold">
                    {language === 'en' ? 'Select your preferred taste profile:' : 'Kies uw favoriete smaakprofiel:'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="flavor_grid">
                  {flavors.map((f) => {
                    const isSelected = selectedFlavor === f.id;
                    return (
                      <button
                        key={f.id}
                        onClick={() => setSelectedFlavor(f.id)}
                        className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-rose-800 text-white border-rose-500 shadow-md'
                            : 'bg-stone-900/60 text-stone-300 border-stone-800 hover:border-stone-700 hover:bg-stone-900'
                        }`}
                        id={`flavor_btn_${f.id}`}
                      >
                        <div className="flex items-center gap-3" id={`flavor_btn_inner_${f.id}`}>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-amber-400 border-amber-400' : 'border-stone-600'
                          }`} id={`flavor_dot_${f.id}`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-stone-950" />}
                          </div>
                          <span className="font-sans text-sm md:text-base" id={`flavor_name_${f.id}`}>
                            {language === 'en' ? f.nameEn : f.nameNl}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Trigger Row */}
              <div className="pt-6 border-t border-stone-800 flex justify-end" id="chef_action_row">
                <button
                  disabled={!selectedMood || !selectedFlavor}
                  onClick={handleCalculate}
                  className={`px-8 py-4 rounded-2xl font-serif text-base font-bold flex items-center gap-2 transition-all duration-300 cursor-pointer ${
                    selectedMood && selectedFlavor
                      ? 'bg-amber-500 text-stone-950 hover:bg-amber-400 shadow-lg shadow-amber-500/20 hover:translate-x-1'
                      : 'bg-stone-800 text-stone-500 border border-stone-800/80 cursor-not-allowed'
                  }`}
                  id="compose_pairing_btn"
                >
                  <span>{language === 'en' ? 'Compose My Tasting Menu' : 'Stel Mijn Tasting Menu Samen'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </motion.div>
          ) : (
            /* Recommendations Card Result Display */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="bg-stone-950 border border-amber-500/30 rounded-3xl p-8 md:p-12 shadow-2xl relative"
              id="chef_recommendation_card"
            >
              <div className="absolute top-0 right-0 p-8 leading-none" id="rec_poker_card">
                <Ticket className="w-24 h-24 text-amber-500/5 rotate-12" />
              </div>

              <div className="space-y-8" id="rec_inner">
                {/* Board Headings */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-800 pb-6" id="rec_header_wrapper">
                  <div id="rec_labels">
                    <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block">
                      {language === 'en' ? 'YOUR BESPOKE BISTROT JOURNEY' : 'UW GEPERSONALISEERDE REIS'}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-white mt-1">
                      {language === 'en' ? 'The Tasting Sequence' : 'De Proefvolgorde'}
                    </h3>
                  </div>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-800 text-stone-400 hover:text-white hover:border-stone-600 transition-colors text-xs font-mono cursor-pointer"
                    id="rec_retry_btn"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'Start From Zero' : 'Terug naar Begin'}</span>
                  </button>
                </div>

                {/* Vertical Step sequence of Food pairing */}
                <div className="grid md:grid-cols-4 gap-6" id="rec_steps_grid">
                  
                  {/* Snack Column */}
                  {recommendation?.snack && (
                    <div className="p-5 bg-stone-900/50 rounded-2xl border border-stone-800/60" id="rec_step_snack">
                      <span className="text-[10px] font-mono text-amber-500 tracking-widest uppercase block mb-2">I. Aperitivo / Bites</span>
                      <h4 className="font-serif text-base font-bold text-white">{recommendation.snack.name}</h4>
                      <p className="text-xs text-stone-400 font-sans mt-2 line-clamp-3">
                        {language === 'en' ? recommendation.snack.descriptionEn : recommendation.snack.descriptionNl}
                      </p>
                      <span className="text-stone-300 font-mono text-xs font-bold block mt-3">€{recommendation.snack.price}</span>
                    </div>
                  )}

                  {/* Main Course Column */}
                  {recommendation?.main && (
                    <div className="p-5 bg-stone-900/80 rounded-2xl border border-stone-700/80 shadow-md ring-1 ring-amber-500/20" id="rec_step_main">
                      <span className="text-[10px] font-mono text-rose-400 tracking-widest uppercase block mb-2">II. Chef’s Entrée</span>
                      <h4 className="font-serif text-base font-bold text-white">{recommendation.main.name}</h4>
                      <p className="text-xs text-stone-400 font-sans mt-2 line-clamp-3">
                        {language === 'en' ? recommendation.main.descriptionEn : recommendation.main.descriptionNl}
                      </p>
                      <span className="text-amber-400 font-mono text-xs font-bold block mt-3">€{recommendation.main.price}</span>
                    </div>
                  )}

                  {/* Natural Wine Pairing Column */}
                  {recommendation?.wine && (
                    <div className="p-5 bg-amber-500/10 rounded-2xl border border-amber-500/20" id="rec_step_wine">
                      <span className="text-[10px] font-mono text-amber-400 tracking-widest uppercase block mb-2">★ Sommelier Pour</span>
                      <h4 className="font-serif text-base font-bold text-amber-300">{recommendation.wine.name}</h4>
                      <p className="text-xs text-stone-400 font-sans mt-2 line-clamp-3">
                        {language === 'en' ? recommendation.wine.descriptionEn : recommendation.wine.descriptionNl}
                      </p>
                      <div className="text-[10px] font-mono mt-3 text-stone-400">
                        {language === 'en' ? recommendation.wine.specsEn : recommendation.wine.specsNl}
                      </div>
                    </div>
                  )}

                  {/* Dessert Column */}
                  {recommendation?.dessert && (
                    <div className="p-5 bg-stone-900/50 rounded-2xl border border-stone-800/60" id="rec_step_dessert">
                      <span className="text-[10px] font-mono text-amber-500 tracking-widest uppercase block mb-2">III. Sweet Ending</span>
                      <h4 className="font-serif text-base font-bold text-white">{recommendation.dessert.name}</h4>
                      <p className="text-xs text-stone-400 font-sans mt-2 line-clamp-3">
                        {language === 'en' ? recommendation.dessert.descriptionEn : recommendation.dessert.descriptionNl}
                      </p>
                      <span className="text-stone-300 font-mono text-xs font-bold block mt-3">€{recommendation.dessert.price}</span>
                    </div>
                  )}

                </div>

                {/* Explanation Summary Block */}
                <div className="p-6 bg-stone-900/40 border border-stone-800 rounded-2xl flex flex-col md:flex-row items-start gap-4" id="rec_explanation_wrapper">
                  <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl" id="rec_exp_icon">
                    <Heart className="w-6 h-6" />
                  </div>
                  <div className="space-y-1" id="rec_exp_text">
                    <h5 className="font-serif font-bold text-white text-sm">
                      {language === 'en' ? "Chef Giulio's Pairing Secrets" : "Chef Giulio's Smaakgeheimen"}
                    </h5>
                    <p className="text-xs md:text-sm text-stone-400 leading-relaxed font-sans">
                      {language === 'en' ? recommendation.explanationEn : recommendation.explanationNl}
                    </p>
                  </div>
                </div>

                {/* Quick Reservation Call */}
                <div className="pt-6 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-4" id="rec_cta_row">
                  <p className="text-xs text-stone-400 font-sans text-center sm:text-left">
                    {language === 'en' 
                      ? 'Love this tailored experience? Book a table for tonight to taste it live.' 
                      : 'Klinkt dit voortreffelijk? Reserveer direct een tafel voor vanavond om het te proeven.'}
                  </p>
                  <a
                    href="#booking"
                    onClick={() => {
                      const el = document.getElementById('booking');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-6 py-3 bg-amber-500 text-stone-950 rounded-xl font-serif text-sm font-bold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/10 text-center w-full sm:w-auto"
                    id="rec_book_table_link"
                  >
                    {language === 'en' ? 'Book This Table Now' : 'Reserveer Deze Tafel'}
                  </a>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

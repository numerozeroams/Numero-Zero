import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { MenuItem, Language } from '../types';
import { Search, SlidersHorizontal, Sparkles, AlertCircle, ShoppingBag, Info, Leaf, Check } from 'lucide-react';

interface MenuProps {
  language: Language;
}

type MainCategoryGroup = 'aperitivo' | 'mains' | 'wines';

export default function Menu({ language }: MenuProps) {
  const [activeGroup, setActiveGroup] = useState<MainCategoryGroup>('aperitivo');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);

  // Define subsections for each category group
  const subCategories: Record<MainCategoryGroup, Array<{ id: string; labelEn: string; labelNl: string }>> = {
    aperitivo: [
      { id: 'snacks', labelEn: 'Snacks & Bites', labelNl: 'Hapjes & Snacks' },
      { id: 'cocktails', labelEn: 'Craft Cocktails', labelNl: 'Cocktails' },
      { id: 'drinks', labelEn: 'Soft Drinks & Juices', labelNl: 'Frisdranken & Sappen' },
      { id: 'beers', labelEn: 'Artisanal Beers', labelNl: 'Ambachtelijke Bieren' }
    ],
    mains: [
      { id: 'starters', labelEn: 'Starters', labelNl: 'Voorgerechten' },
      { id: 'primi', labelEn: 'Primi Piatti (Pasta / Risotto)', labelNl: 'Primi Piatti (Deegwaren)' },
      { id: 'secondi', labelEn: 'Secondi Piatti (Mains)', labelNl: 'Secondi Piatti (Hoofdgerechten)' },
      { id: 'dessert', labelEn: 'Desserts & Sweets', labelNl: 'Nagerechten & Zoetigheid' }
    ],
    wines: [
      { id: 'sparkling', labelEn: 'Sparkling & Pet-Nat', labelNl: 'Mousserend & Pet-Nat' },
      { id: 'white', labelEn: 'White Wines', labelNl: 'Witte Wijnen' },
      { id: 'orange', labelEn: 'Orange & Skin-Contact', labelNl: 'Oranje &' },
      { id: 'rose', labelEn: 'Rosé Wines', labelNl: 'Rosé Wijnen' },
      { id: 'red', labelEn: 'Red Wines', labelNl: 'Rode Wijnen' }
    ]
  };

  // Extract all unique badges from menu items to support filtering
  const allBadges = useMemo(() => {
    const badgesSet = new Set<string>();
    MENU_ITEMS.forEach((item) => {
      item.badges?.forEach((badge) => badgesSet.add(badge));
    });
    return Array.from(badgesSet);
  }, []);

  // Filter items matching search + badge + activeGroup category subsections
  const filteredItemsBySubcategory = useMemo(() => {
    const subcategoryIds = subCategories[activeGroup].map(sub => sub.id);
    const result: Record<string, MenuItem[]> = {};
    
    subcategoryIds.forEach(subId => {
      result[subId] = [];
    });

    MENU_ITEMS.forEach(item => {
      if (!subcategoryIds.includes(item.category)) return;

      // Filter by search query
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.descriptionEn?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
        (item.descriptionNl?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
        (item.specsEn?.toLowerCase() || '').includes(searchQuery.toLowerCase());

      // Filter by Badge
      const matchesBadge = !selectedBadge || item.badges?.includes(selectedBadge);

      if (matchesSearch && matchesBadge) {
        result[item.category].push(item);
      }
    });

    return result;
  }, [activeGroup, searchQuery, selectedBadge]);

  const hasResults = useMemo(() => {
    return Object.values(filteredItemsBySubcategory).some(list => (list as MenuItem[]).length > 0);
  }, [filteredItemsBySubcategory]);

  const toggleBadge = (badge: string) => {
    setSelectedBadge(current => current === badge ? null : badge);
  };

  return (
    <section className="py-20 bg-stone-50 text-stone-900 border-b border-stone-200 scroll-mt-20" id="menu">
      <div className="max-w-6xl mx-auto px-6" id="menu_container">
        
        {/* Title Block */}
        <div className="text-center max-w-xl mx-auto mb-12" id="menu_header">
          <span className="text-xs font-mono tracking-widest text-rose-800 uppercase" id="menu_kicker">
            {language === 'en' ? 'OUR MODERN ITALIAN KITCHEN' : 'ONZE MODERN ITALIAANSE KEUKEN'}
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-stone-900 mt-2 tracking-tight" id="menu_title">
            {language === 'en' ? 'The Seasonal Menu' : 'De Menukaart'}
          </h2>
          <p className="text-stone-500 font-sans text-xs md:text-sm mt-3" id="menu_subtitle">
            {language === 'en' 
              ? 'Hand-written recipes crafted daily. Low-sulfur natural wines paired with memories.' 
              : 'Elke dag met de hand bereid. Sulfietvrije natuurwijnen vergezeld van pure smaak.'}
          </p>
        </div>

        {/* Global Controls Grid */}
        <div className="space-y-6 mb-12 bg-white border border-stone-200 p-6 rounded-3xl shadow-sm" id="menu_controls">
          
          {/* Main Tabs Segment */}
          <div className="flex justify-center border-b border-stone-100 pb-4" id="main_tabs">
            <div className="inline-flex bg-stone-100 p-1.5 rounded-2xl gap-1 w-full md:w-auto" id="main_tabs_inner">
              {(['aperitivo', 'mains', 'wines'] as MainCategoryGroup[]).map((group) => (
                <button
                  key={group}
                  onClick={() => {
                    setActiveGroup(group);
                    setSelectedBadge(null);
                  }}
                  className={`flex-1 md:flex-initial px-6 py-3 rounded-xl font-serif text-sm md:text-base transition-all duration-300 relative ${
                    activeGroup === group
                      ? 'bg-rose-800 text-white shadow-sm font-bold'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200'
                  }`}
                  id={`tab_btn_${group}`}
                >
                  <span className="relative z-10 block capitalize">
                    {group === 'aperitivo' 
                      ? (language === 'en' ? 'Aperitivo & Drinks' : 'Aperitivo & Drankjes')
                      : group === 'mains' 
                        ? (language === 'en' ? 'Bistrot Mains' : 'Keuken & Primi') 
                        : (language === 'en' ? 'Natural Wines' : 'Natuurwijnen')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Search + Badges Row */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between" id="search_badges_row">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80" id="search_input_container">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
              <input
                type="text"
                placeholder={language === 'en' ? 'Search dishes or grape varieties...' : 'Zoeken naar gerechten of druiven...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-100 border border-transparent rounded-2xl pl-10 pr-4 py-2.5 text-sm font-sans text-stone-950 placeholder:text-stone-400 focus:outline-none focus:border-rose-300 focus:bg-white transition-all duration-200"
                id="menu_search_input"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-stone-400 hover:text-stone-600"
                  id="search_clear_btn"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Badges Filters */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-start md:justify-end items-center" id="filter_badges_container">
              <div className="flex items-center gap-1.5 text-xs text-stone-500 font-mono mr-2" id="filter_label">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{language === 'en' ? 'Filter:' : 'Filter:'}</span>
              </div>
              
              {allBadges.map((badge) => {
                const isSelected = selectedBadge === badge;
                return (
                  <button
                    key={badge}
                    onClick={() => toggleBadge(badge)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-sans tracking-wide border transition-all duration-200 leading-none flex items-center gap-1 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-800 text-white border-emerald-800 font-semibold'
                        : 'bg-stone-50 text-stone-600 border-stone-200 hover:border-stone-400 hover:bg-stone-100'
                    }`}
                    id={`badge_filter_${badge.replace(/\s+/g, '_')}`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    {badge}
                  </button>
                );
              })}

              {selectedBadge && (
                <button
                  onClick={() => setSelectedBadge(null)}
                  className="text-xs text-rose-800 hover:underline hover:text-rose-950 font-mono"
                  id="reset_filters_btn"
                >
                  {language === 'en' ? 'Clear' : 'Wissen'}
                </button>
              )}
            </div>

          </div>

        </div>

        {/* Menu Listings Container */}
        <div className="min-h-[400px]" id="menu_results_container">
          <AnimatePresence mode="wait">
            {!hasResults ? (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col items-center justify-center text-center py-24 bg-white border border-stone-200 rounded-3xl p-8"
                id="menu_no_results"
              >
                <AlertCircle className="w-12 h-12 text-rose-800 mb-4 stroke-[1.5]" />
                <h4 className="text-xl font-serif text-stone-900 font-bold">
                  {language === 'en' ? 'No dishes matched your criteria' : 'Geen gerechten gevonden'}
                </h4>
                <p className="text-stone-500 font-sans text-xs md:text-sm mt-1 max-w-sm">
                  {language === 'en'
                    ? 'Try clearing searches or changing active filters to explore the rest of the bistrot menu.'
                    : 'Probeer uw zoekopdracht te wijzigen of filters te wissen om de rest van de kaart te zien.'}
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedBadge(null);
                  }}
                  className="mt-6 px-5 py-2.5 bg-rose-800 hover:bg-rose-950 text-white rounded-xl text-xs font-sans font-bold transition-colors cursor-pointer"
                  id="reset_all_search_btn"
                >
                  {language === 'en' ? 'Reset All Filters' : 'Alle Filters Wissen'}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={activeGroup + (selectedBadge || '') + searchQuery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-16"
                id="menu_categories_grid"
              >
                {subCategories[activeGroup].map((subCategory) => {
                  const items = filteredItemsBySubcategory[subCategory.id] || [];
                  if (items.length === 0) return null;

                  return (
                    <div key={subCategory.id} className="space-y-6" id={`subcategory_panel_${subCategory.id}`}>
                      {/* Subcategory Label */}
                      <div className="flex items-center gap-4" id={`subcategory_header_${subCategory.id}`}>
                        <h3 className="text-xl md:text-2xl font-serif text-stone-900 font-extrabold tracking-tight shrink-0">
                          {language === 'en' ? subCategory.labelEn : subCategory.labelNl}
                        </h3>
                        <div className="h-[1px] w-full bg-stone-200" />
                      </div>

                      {/* Subcategory Items Grid */}
                      <div className="grid md:grid-cols-2 gap-8" id={`subcategory_grid_${subCategory.id}`}>
                        {items.map((item, index) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.4) }}
                            className="bg-white hover:bg-amber-50/10 border border-stone-200/80 p-6 rounded-2xl transition-all duration-300 shadow-sm relative group flex flex-col justify-between"
                            id={`menu_item_card_${item.id}`}
                          >
                            <div className="space-y-3" id={`menu_item_info_${item.id}`}>
                              {/* Item Header (Name + Price) */}
                              <div className="flex justify-between items-start gap-4" id={`menu_item_header_${item.id}`}>
                                <h4 className="font-serif text-lg text-stone-950 font-bold group-hover:text-rose-800 transition-colors">
                                  {item.name}
                                </h4>
                                
                                <div className="font-mono text-stone-900 text-right shrink-0" id={`menu_item_price_${item.id}`}>
                                  {item.category === 'red' || item.category === 'white' || item.category === 'orange' || item.category === 'sparkling' || item.category === 'rose' ? (
                                    <div className="flex flex-col text-xs md:text-sm">
                                      {item.priceGlass && (
                                        <span>
                                          {language === 'en' ? 'Glass' : 'Glas'}: <strong className="text-stone-950">€{item.priceGlass.toFixed(2).replace('.00', '')}</strong>
                                        </span>
                                      )}
                                      {item.priceBottle && (
                                        <span>
                                          {language === 'en' ? 'Bottle' : 'Fles'}: <strong className="text-rose-800 text-sm md:text-base font-bold">€{item.priceBottle}</strong>
                                        </span>
                                      )}
                                    </div>
                                  ) : (
                                    <span className="text-rose-800 text-lg font-bold">
                                      €{item.price}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Specs Info (Grape / Volume / Alcohol context block for wines/beers) */}
                              {(item.specsEn || item.volume || item.abv) && (
                                <div className="text-xs text-stone-500 font-mono flex flex-wrap gap-x-3 gap-y-1 py-1 px-2.5 bg-stone-100 rounded" id={`menu_item_specs_${item.id}`}>
                                  {item.volume && <span>{item.volume}</span>}
                                  {item.abv && <span>{item.abv}</span>}
                                  <span>{language === 'en' ? item.specsEn : item.specsNl}</span>
                                </div>
                              )}

                              {/* Ingredient / Story Description */}
                              <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-sans" id={`menu_item_desc_${item.id}`}>
                                {language === 'en' ? item.descriptionEn : item.descriptionNl}
                              </p>
                            </div>

                            {/* Item Badges / Footer Row */}
                            {item.badges && item.badges.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-4 pt-3 border-t border-stone-100" id={`menu_item_badges_${item.id}`}>
                                {item.badges.map((b) => (
                                  <span
                                    key={b}
                                    className="px-2 py-0.5 rounded text-[10px] font-sans font-medium tracking-wide uppercase bg-amber-50 text-amber-800 border border-amber-200/40"
                                    id={`menu_badge_${item.id}_${b}`}
                                  >
                                    {b}
                                  </span>
                                ))}
                              </div>
                            )}

                          </motion.div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // === SNACKS ===
  {
    id: 'cracker_ai_funghi',
    name: 'Cracker ai funghi',
    category: 'snacks',
    price: 7,
    descriptionEn: 'Mushroom duxelles, fine shaved aged parmesan cheese, on a handmade crispy cracker base.',
    descriptionNl: 'Paddenstoelen-duxelles, fijn gesneden gerijpte parmezaanse kaas op een krokante cracker.',
    badges: ['Vegetarian'],
    pairedWith: ['charme', 'negroni']
  },
  {
    id: 'bella_di_cerignola',
    name: 'Bella di cerignola',
    category: 'snacks',
    price: 5,
    descriptionEn: 'Fleshy, buttery marinated green olives from the sun-drenched orchards of Apulia.',
    descriptionNl: 'Vlezige en romige gemarineerde groene olijven uit de zonovergoten boomgaarden van Puglia.',
    badges: ['Vegan', 'Vegetarian', 'Gluten-Free'],
    pairedWith: ['ancestrale', 'limoncello_spritz']
  },
  {
    id: 'giardiniera',
    name: 'Italian style giardiniera',
    category: 'snacks',
    price: 5,
    descriptionEn: 'Traditionally lactic-fermented and pickled garden-fresh vegetables with hints of garlic and laurel.',
    descriptionNl: 'Traditioneel gefermenteerde en ingelegde knapperige seizoensgroenten met knoflook en laurier.',
    badges: ['Vegan', 'Vegetarian', 'Gluten-Free'],
    pairedWith: ['chakra_blu', 'berto_spritz']
  },
  {
    id: 'crocchetta_crudo',
    name: 'Crocchetta crudo & Gouda cheese',
    category: 'snacks',
    price: 8,
    descriptionEn: 'Savoury, crispy croquettes stuffed with prosciutto crudo and rich Dutch Gouda cheese (4 pieces).',
    descriptionNl: 'Hartige, krokante kroketjes gevuld met Italiaanse parmaham en rijke Hollandse Goudse kaas (4 stuks).',
    badges: ['Chef Recommended'],
    pairedWith: ['pantun_rosso', 'local_beer']
  },
  {
    id: 'cavolfiore_puttanesca',
    name: 'Cavolfiore alla puttanesca',
    category: 'snacks',
    price: 15,
    descriptionEn: 'Puttanesca glazed roasted cauliflower, savoury miso mayonnaise, refreshing citrus gel, green herb oil, and delicate raw cauliflower carpaccio.',
    descriptionNl: 'Bloemkool met pittige puttanesca-glazuur, hartige miso-mayonaise, frisse citrusgel, groene kruidenolie en knapperige, dun gesneden bloemkoolcarpaccio.',
    badges: ['Vegetarian', 'Chef Recommended'],
    pairedWith: ['derthona', 'sorso_antico']
  },

  // === STARTERS ===
  {
    id: 'tartelletta_ai_funghi',
    name: 'Tartelletta ai funghi',
    category: 'starters',
    price: 16,
    descriptionEn: 'Delicate pastry shell filled with rich mushroom duxelles, topped with raw, thinly sliced seasonal forest mushroom carpaccio.',
    descriptionNl: 'Fijne bladerdeegtaart gevuld met rijke paddenstoelen-duxelles, afgemaakt met een carpaccio van rauwe, dungesneden seizoenspaddenstoelen.',
    badges: ['Vegetarian'],
    pairedWith: ['le_canon_rouge', 'derthona']
  },
  {
    id: 'salsiccia_patate',
    name: 'Salsiccia, patate, castagne e melograno',
    category: 'starters',
    price: 18,
    descriptionEn: 'Artisanal Italian sausage, roasted forest chestnuts, light and airy potato foam, rich noisette hazelnut butter, and tart ruby pomegranate seeds.',
    descriptionNl: 'Ambachtelijke Italiaanse venkelworst, geroosterde tamme kastanjes, luchtig aardappelschuim, diepe hazelnootboter en sappige granaatappelpitjes.',
    badges: ['Gluten-Free'],
    pairedWith: ['pantun_rosso', 'sorso_antico']
  },
  {
    id: 'ceviche_orata',
    name: 'Ceviche di orata',
    category: 'starters',
    price: 19,
    descriptionEn: 'Citrus-cured sea bream paired with crunchy kohlrabi ravioli, fresh cucumber, crisp green apple slices, and umami-rich miso mayo.',
    descriptionNl: 'Ceviche van ziloute zeebrasem, gecombineerd met knapperige ravioli van koolrabi, frisse komkommer, zure groene appel en hartige miso-mayo.',
    badges: ['Seafood', 'Chef Recommended', 'Gluten-Free'],
    pairedWith: ['nu_litr_orange', 'cuvee_bistrologie']
  },

  // === PRIMI ===
  {
    id: 'risotto_tartufo',
    name: 'Risotto nero al tartufo',
    category: 'primi',
    price: 21,
    descriptionEn: 'Rich black truffle risotto simmered in forest mushroom garum, finished with a bright parsley condiment. Extra truffle available for +€5.',
    descriptionNl: 'Aromatische zwarte truffel risotto gegaard in bospaddenstoelen-garum, verfijnd met een frisse peterselie-dressing. Extra truffel mogelijk voor +€5.',
    badges: ['Vegetarian', 'Gluten-Free', 'Chef Recommended'],
    pairedWith: ['bandita', 'derthona']
  },
  {
    id: 'orecchiette_ragu',
    name: 'Orecchiette al ragù di selvaggina',
    category: 'primi',
    price: 20,
    descriptionEn: 'Traditional ear-shaped pasta tossed in robust, slow-simmered wild game ragù, punctuated by spicy fresh horseradish and wild rocket.',
    descriptionNl: 'Traditionele schelpjespasta met rijke en langzaam gesmoorde ragù van wild, afgemaakt met geraspte scherpe mierikswortel en verse rucola.',
    badges: [],
    pairedWith: ['sorso_antico', 'concerto_de_venise']
  },
  {
    id: 'spaghetto_mare',
    name: 'Spaghetto di mare',
    category: 'primi',
    price: 20,
    descriptionEn: 'Thick hand-rolled spaghetti tossed in a sweet-and-savoury pumpkin lobster reduction, topped with cured red shrimps and grated lemon zest.',
    descriptionNl: 'Dikker gerolde spaghetti gegooid in een zoete, volle pompoen-kreeftensaus, afgemaakt met smaakvolle rode garnalen en frisse citroenzest.',
    badges: ['Seafood'],
    pairedWith: ['emagliole', 'nu_litr_orange']
  },

  // === SECONDI ===
  {
    id: 'sedano_rapa',
    name: 'Sedano rapa',
    category: 'secondi',
    price: 24,
    descriptionEn: 'Caramelized roasted celeriac steak, toasted hazelnuts, harissa beurre blanc, crispy celery salad, and tapioca pearls.',
    descriptionNl: 'Gekarameliseerde geroosterde knolselderij, knapperige hazelnoten, romige harissa beurre blanc, een frisse selderijsalade en tapiocaparels.',
    badges: ['Vegetarian', 'Gluten-Free'],
    pairedWith: ['derthona', 'ex_alba']
  },
  {
    id: 'guancia_vitello',
    name: 'Guancia di vitello brasata',
    category: 'secondi',
    price: 25.5,
    descriptionEn: 'Succulent 12-hour braised veal cheek meltingly tender, served over velvety potato purée and finished with delicate microgreens.',
    descriptionNl: 'Mals gesmoorde kalfswang (12 uur gegaard), geserveerd op een fluweelzachte, romige aardappelpuree met jonge microgroenten.',
    badges: ['Gluten-Free', 'Chef Recommended'],
    pairedWith: ['concerto_montreal', 'thorc']
  },
  {
    id: 'polpo_lardo',
    name: 'Polpo e lardo',
    category: 'secondi',
    price: 26,
    descriptionEn: 'Charred, roasted Adriatic octopus wrapped in melt-in-the-mouth Lardo di Colonnata, served with mild spicy harissa, chives, turnip tops, and miso mayo.',
    descriptionNl: 'Stoer geroosterde octopus omwikkeld met flinterdunne Lardo di Colonnata, geserveerd met harissa-olie, bieslook, knapperige raapstelen en miso-mayo.',
    badges: ['Seafood'],
    pairedWith: ['nu_litr_orange', 'pantun_rosso']
  },

  // === DESSERT ===
  {
    id: 'arancia_rossa_sorbet',
    name: 'Arancia rossa, zucca e zafferano',
    category: 'dessert',
    price: 13,
    descriptionEn: 'Refreshing blood orange sorbet served with golden saffron cremeux, sweet spiced pumpkin carpaccio, crispy amaretto crumble, and toasted almond flakes.',
    descriptionNl: 'Frisse bloedsinaasappelsorbet met een luxe saffraancrémeux, zoete pompoencarpaccio, krokante amaretto-kruimels en geschaafde amandelen.',
    badges: ['Vegetarian'],
    pairedWith: ['amaretto_sour', 'espresso_martini']
  },
  {
    id: 'tirami_new',
    name: 'Tirami-new',
    category: 'dessert',
    price: 11,
    descriptionEn: 'A playful and contemporary reconstruction of classical Italian Tiramisu, layered with espresso-soaked savoiardi, hyper-light mascarpone siphon foam, and dark cocoa dust.',
    descriptionNl: 'Een speelse en eigentijdse deconstructie van de klassieke Italiaanse tiramisu met espresso, ultralicht mascarponeschuim uit de sifon en pure cacao.',
    badges: ['Vegetarian', 'Chef Recommended'],
    pairedWith: ['espresso_martini', 'negroni']
  },
  {
    id: 'gelato_day',
    name: 'Gelato of the day',
    category: 'dessert',
    price: 5,
    descriptionEn: 'Churned daily in our kitchen using local seasonal ingredients. Please ask your host for today’s sensory creations.',
    descriptionNl: 'Dagelijks vers gedraaid ijs in onze keuken met seizoensingrediënten uit de buurt. Vraag uw gastvrouw/-heer naar de smaak van de dag.',
    badges: ['Vegetarian'],
    pairedWith: ['limoncello_spritz']
  },

  // === COCKTAILS ===
  {
    id: 'mimosa',
    name: 'Mimosa',
    category: 'cocktails',
    price: 10,
    descriptionEn: 'Ancestrale sparkling natural wine layered with freshly squeezed sweet orange juice.',
    descriptionNl: 'Bruisende Ancestrale natuurwijn gelaagd met versgeperst zoet sinaasappelsap.',
    badges: ['Vegan', 'Vegetarian']
  },
  {
    id: 'limoncello_spritz',
    name: 'Limoncello Spritz',
    category: 'cocktails',
    price: 11,
    descriptionEn: 'Artisanal Amalfi limoncello, natural sparkling wine, splash of soda, and fragrant garden mint.',
    descriptionNl: 'Ambachtelijke Amalfi limoncello, mousserende natuurwijn, een scheutje bruiswater en frisse munt.',
    badges: ['Vegan', 'Vegetarian']
  },
  {
    id: 'negroni',
    name: 'Negroni',
    category: 'cocktails',
    price: 12,
    descriptionEn: 'The absolute bitter-sweet Italian classic: red Vermouth, Campari, and artisanal juniper gin.',
    descriptionNl: 'De absolute bitterzoete Italiaanse klassieker: rijke rode Vermout, Campari en ambachtelijke gin.',
    badges: ['Vegan', 'Vegetarian']
  },
  {
    id: 'espresso_martini',
    name: 'Espresso Martini',
    category: 'cocktails',
    price: 12,
    descriptionEn: 'Freshly pulled single-origin Italian espresso shot, clean vodka, and rich coffee liqueur.',
    descriptionNl: 'Vers gezette espresso van single-origin bonen, pure vodka en intense koffielikeur.',
    badges: ['Vegan', 'Vegetarian']
  },
  {
    id: 'berto_spritz',
    name: 'Berto Spritz',
    category: 'cocktails',
    price: 12,
    descriptionEn: 'Berto Aperitivo liqueur, ancestral prosecco, sparkling soda, and a green Italian giant olive.',
    descriptionNl: 'Berto Aperitivo-likeur, ancestrale prosecco, soda en een reusachtige Italiaanse groene olijf.',
    badges: ['Vegan', 'Vegetarian']
  },
  {
    id: 'amaretto_sour',
    name: 'Amaretto Sour',
    category: 'cocktails',
    price: 13,
    descriptionEn: 'High-quality Amaretto liqueur, freshly squeezed yellow lemon, and our home-cooked wild pumpkin & marigold floral syrup.',
    descriptionNl: 'Zachte Amaretto-likeur, versgeperst citroensap en onze huisgemaakte siroop van herfstpompoen en goudsbloem.',
    badges: ['Vegetarian', 'Chef Recommended']
  },

  // === DRINKS ===
  {
    id: 'soft_drinks',
    name: 'Cola, Fanta, Chinotto',
    category: 'drinks',
    price: 4,
    descriptionEn: 'Classic soda options including Chinotto—the bittersweet, dark Italian herbal citrus drink.',
    descriptionNl: 'Klassieke sodakeuzes inclusief Chinotto: de bitterzoete, kruidige donkere Italiaanse frisdrank.'
  },
  {
    id: 'apple_juice',
    name: 'Apple Juice',
    category: 'drinks',
    price: 4,
    descriptionEn: 'Organic cloudy apple juice pressed from regional Dutch orchards.',
    descriptionNl: 'Biologische troebele appelsap, koudgeperst in lokale Nederlandse boomgaarden.'
  },
  {
    id: 'ice_tea',
    name: 'Ice Tea',
    category: 'drinks',
    price: 4,
    descriptionEn: 'House-infused organic black tea sweetened with a light brush of local floral honey.',
    descriptionNl: 'Huisgemaakte biologische ijsthee, zacht gezoet met een vleugje vloeibare bloemenhoning.'
  },
  {
    id: 'orange_juice',
    name: 'Orange Juice',
    category: 'drinks',
    price: 4,
    descriptionEn: 'Freshly squeezed sweet oranges packed with sunshine and vitamin C.',
    descriptionNl: 'Versgeperst sap van zongerijpte handsinaasappels, boordevol smaak en vitamine C.'
  },
  {
    id: 'sparkling_water',
    name: 'Sparkling water 75cl',
    category: 'drinks',
    price: 6,
    descriptionEn: 'Pure mountain mineral water bottled to accompany fine dining (Large format).',
    descriptionNl: 'Zuiver mineraalwater met fijne bubbel, perfect voor bij het diner (Grote fles).'
  },

  // === BEERS ===
  {
    id: 'local_beer',
    name: 'Local craft beer',
    category: 'beers',
    price: 5.5,
    descriptionEn: 'Rotating local craft draft from Amsterdam’s microbreweries.',
    descriptionNl: 'Wisselend lokaal speciaalbier van de tap, rechtstreeks uit Amsterdamse microbrouwerijen.'
  },
  {
    id: 'flea_golden',
    name: 'Flea Golden Ale (IT)',
    category: 'beers',
    price: 6.5,
    descriptionEn: 'Italian golden top-fermented ale, crafted with pure water from the Apennine streams, delivering light floral hops.',
    descriptionNl: 'Bovengistend Italiaans goudblond bier, gebrouwen met puur bronwater uit de Apennijnen, met subtiele florale hop.'
  },
  {
    id: 'flea_blanche',
    name: 'Flea Blanche (IT)',
    category: 'beers',
    price: 6.5,
    descriptionEn: 'Flea brewery’s Belgian-style wheat beer, infused with coriander, bitter orange peel, and raw Gualdo Tadino malt.',
    descriptionNl: 'Witbier van bierbrouwerij Flea, verfijnd met frisse koriander, bittere sinaasappelschil en ruwe gerstemout.'
  },
  {
    id: 'zero_beer',
    name: '0% Alcool',
    category: 'beers',
    price: 4,
    descriptionEn: 'Refreshing alcohol-free beer with clean crisp grain notes.',
    descriptionNl: 'Verfrissend alcoholvrij bier met een zuivere afdronk.'
  },

  // === RED WINES ===
  {
    id: 'thorc',
    name: 'Thorc',
    category: 'red',
    price: 35,
    priceGlass: 7.50,
    priceBottle: 35,
    specsEn: '2022, mixed traditional grapes, braccia rese, Piemonte (IT), 11.5% abv',
    specsNl: '2022, gemengde druiven, braccia rese, Piemonte (IT), 11.5% alc',
    descriptionEn: 'An approachable, light and vibrant ruby red. Rustic earthy notes with wild forest berries and crisp acidity.',
    descriptionNl: 'Een toegankelijke, lichte en levendige robijnrode natuurwijn. Rustieke aardse tonen met bosbessen en fijne zuren.',
    badges: ['Natural', 'Vegan']
  },
  {
    id: 'pantun_rosso',
    name: 'Pantun Rosso',
    category: 'red',
    price: 35,
    priceGlass: 7.50,
    priceBottle: 35,
    specsEn: '2020, primitivo, cantine pantun, Puglia (IT), 14.5% abv',
    specsNl: '2020, primitivo, cantine pantun, Puglia (IT), 14.5% alc',
    descriptionEn: 'Deep, rich, and naturally expressive. Sun-ripened dark plum, dark cacao spice, full-bodied with structured tannins.',
    descriptionNl: 'Diep, vol en natuurlijk expressief. Zongerijpte pruim, zwarte cacao en specerijen, met een krachtige, gestructureerde tanninestructuur.',
    badges: ['Natural', 'Organic']
  },
  {
    id: 'sorso_antico',
    name: 'Sorso Antico',
    category: 'red',
    price: 40,
    priceGlass: 8,
    priceBottle: 40,
    specsEn: '2022, aglianico, natalino del prete, Puglia (IT), 14% abv',
    specsNl: '2022, aglianico, natalino del prete, Puglia (IT), 14% alc',
    descriptionEn: 'Intense and structured. Old-vine Aglianico showcasing black cherry, wild leathery notes, and dry Mediterranean scrub.',
    descriptionNl: 'Intens en krachtig. Gemaakt van oude Aglianico stokken met zwarte kersen, wilde leeraroma’s en gedroogde mediterrane boskruiden.',
    badges: ['Natural', 'Biodynamic']
  },
  {
    id: 'le_canon_rouge',
    name: 'Le Canon Rouge',
    category: 'red',
    price: 45,
    priceBottle: 45,
    specsEn: "2022, syrah, la grande colline, noord rhône (FR)",
    specsNl: "2022, syrah, la grande colline, noord rhône (FR)",
    descriptionEn: 'Iconic wild Syrah from legend Hirotake Ooka. Zero sulfur added. Explosive notes of violet, white and black pepper, gamey and alive.',
    descriptionNl: 'Iconische wilde Syrah van legende Hirotake Ooka. Volkomen sulfietvrij. Explosieve tonen van viooltjes, zwarte peper, wild en springlevend.',
    badges: ['Natural', 'Sulfite-Free', 'Chef Recommended']
  },
  {
    id: 'bandita',
    name: 'Bandita',
    category: 'red',
    price: 50,
    priceBottle: 50,
    specsEn: '2021, barbera, cascina tavijn, Piemonte (IT), 14% abv',
    specsNl: '2021, barbera, cascina tavijn, Piemonte (IT), 14% alc',
    descriptionEn: 'A bold, beautifully rebellious Barbera. Wild blackberry, bright snappy acidity, and deep yeast character from Piedmont foothills.',
    descriptionNl: 'Een eigenzinnige, prachtige rebelse Barbera. Wilde braam, levendige fruitige zuren en een rijk gistkarakter van de heuvels in Piemonte.',
    badges: ['Natural', 'Organic']
  },
  {
    id: 'concerto_de_venise',
    name: 'Concerto de Venise',
    category: 'red',
    price: 90,
    priceBottle: 90,
    specsEn: "2020, cabernet franc / pineau d'aunis, jeanne-pierre Robinot, Loire (FR)",
    specsNl: "2020, cabernet franc / pineau d'aunis, jeanne-pierre Robinot, Loire (FR)",
    descriptionEn: 'A masterpiece from natural wine icon Jean-Pierre Robinot. Intricate forest floor, wild musk, white pepper, and exquisite persistence.',
    descriptionNl: 'Een meesterwerk van natuurwijnicoon Jean-Pierre Robinot. Complexe tonen van bosgrond, wilde muskus, witte peper en een oneindig lange afdronk.',
    badges: ['Natural', 'Collectible', 'Biodynamic']
  },
  {
    id: 'concerto_montreal',
    name: 'Concerto Montreal La Nuit',
    category: 'red',
    price: 95,
    priceBottle: 95,
    specsEn: "2022, cabernet franc / pineau d'aunis, jeanne-pierre robinot, Loire (FR), 12.5% abv",
    specsNl: "2022, cabernet franc / pineau d'aunis, jeanne-pierre robinot, Loire (FR), 12.5% alc",
    descriptionEn: 'Stunning nocturnal companion. Complex red fruit, mineral stone, graphite, and rare spices with perfect silky mouthfeel.',
    descriptionNl: 'Een fabelachtige nachtelijke metgezel. Rijp rood fruit, minerale kiezel, grafiet en zeldzame specerijen met een zijdezacht mondgevoel.',
    badges: ['Natural', 'Collectible']
  },

  // === ORANGE WINES ===
  {
    id: 'nu_litr_orange',
    name: 'Nù Litr - Orange (1L)',
    category: 'orange',
    price: 50,
    priceGlass: 8,
    priceBottle: 50,
    volume: '1L',
    specsEn: '2020, falanghina, progetto calcarius, Puglia (IT), 12% abv',
    specsNl: '2020, falanghina, progetto calcarius, Puglia (IT), 12% alc',
    descriptionEn: 'Presented in a generous 1L local bottle. Fermented on skins, exploding with dried apricot, orange blossom, and mineral saltiness.',
    descriptionNl: 'Geserveerd in een royale literfles. Op de schil gefermenteerd met aroma’s van gedroogde abrikoos, oranjebloesem en een minerale ziltigheid.',
    badges: ['Natural', 'Skins Fermented', 'Vegan']
  },
  {
    id: 'ex_alba',
    name: 'Ex Alba',
    category: 'orange',
    price: 50,
    priceBottle: 50,
    specsEn: '2023, trebbiano, podere pradarolo, Emilia Romagna (IT), 11% abv',
    specsNl: '2023, trebbiano, podere pradarolo, Emilia Romagna (IT), 11% alc',
    descriptionEn: 'Extended skin contact Trebbiano. Dried herbs, organic honey wax, firm tannin structure and intense amber golden hue.',
    descriptionNl: 'Verlengd schilcontact Trebbiano. Geuren van droge keukenkruiden, biologische honingwas, stevige tannines en een diepe amberkleur.',
    badges: ['Natural', 'Organic']
  },

  // === WHITE WINES ===
  {
    id: 'pantun_bianco',
    name: 'Pantun Bianco',
    category: 'white',
    price: 35,
    priceGlass: 7.50,
    priceBottle: 35,
    specsEn: '2022, verdeca / greco bianco, cantina pantun, Puglia (IT), 12.5% abv',
    specsNl: '2022, verdeca / greco bianco, cantina pantun, Puglia (IT), 12.5% alc',
    descriptionEn: 'Fresh, mineral, and rustic white. Bright green apple, wild daisies, yeast sediment with an authentic raw edge.',
    descriptionNl: 'Fris, mineraal en heerlijk rustiek. Groene appel, madeliefjes, en een authentieke troebele giststructuur.',
    badges: ['Natural', 'Organic']
  },
  {
    id: 'emagliole',
    name: "'E Magliole",
    category: 'white',
    price: 35,
    priceGlass: 7.50,
    priceBottle: 35,
    specsEn: '2022, caprettone / falanghina, tenute matrone, Campania (IT), 12.5% abv',
    specsNl: '2022, caprettone / falanghina, tenute matrone, Campania (IT), 12.5% alc',
    descriptionEn: 'Volcanic white grown on the slopes of Mount Vesuvius. Salty mineral smoke, preserved lemon, and structured wild acidity.',
    descriptionNl: 'Vulkanische witte wijn van de hellingen van de Vesuvius. Ziltige minerale rook, ingelegde citroen en een mooie levendige zuurgraad.',
    badges: ['Natural', 'Volcanic Soil', 'Chef Recommended']
  },
  {
    id: 'nu_litr_white',
    name: 'Nù Litr - White (1L)',
    category: 'white',
    price: 50,
    priceGlass: 8,
    priceBottle: 50,
    volume: '1L',
    specsEn: '2020, bombino bianco, progetto calcarius, Puglia (IT), 11% abv',
    specsNl: '2020, bombino bianco, progetto calcarius, Puglia (IT), 11% alc',
    descriptionEn: 'High-acid and high-joy chalky white. Crisp saline splash, sour granny smith apples, and absolute crushable freshness.',
    descriptionNl: 'Kalkrijke witte wijn vol frisheid en plezier. Zilte zuren, groene appeltjes en een ultieme doordrinkbaarheid.',
    badges: ['Natural', 'Biodynamic', 'Vegan']
  },
  {
    id: 'derthona',
    name: 'Derthona',
    category: 'white',
    price: 50,
    priceBottle: 50,
    specsEn: '2022, timorasso, valli unite, Piemonte (IT), 13% abv',
    specsNl: '2022, timorasso, valli unite, Piemonte (IT), 13% alc',
    descriptionEn: 'Rich, honeyed yet bone-dry Piedmontese Timorasso. Almond husk, gasoline mineral spark, yellow ripe peach, and great ageability.',
    descriptionNl: 'Rijke, honingzoete doch kurkdroge Timorasso uit Piemonte. Amandelschil, mineralen, rijpe gele perzik en groot bewaarpotentieel.',
    badges: ['Natural', 'Old Variety', 'Organic']
  },
  {
    id: 'chakra_essenza',
    name: 'Chakra Essenza',
    category: 'white',
    price: 65,
    priceBottle: 65,
    specsEn: '2023, verdeca, giovanni aiello, Puglia (IT), 12% abv',
    specsNl: '2023, verdeca, giovanni aiello, Puglia (IT), 12% alc',
    descriptionEn: 'The pure essence of wild limestone soils. Scent of jasmine flowers, white thyme leaves, marine ocean breeze, and long balanced finish.',
    descriptionNl: 'De pure essentie van de wilde kalksteengronden in Puglia. Parfum van jasmijn, tijm, zilte zeebries en een lang gebalanceerde finale.',
    badges: ['Natural', 'Handcrafted', 'Vegan']
  },
  {
    id: 'cuvee_bistrologie',
    name: 'Cuvée Bistrologie',
    category: 'white',
    price: 85,
    priceBottle: 85,
    specsEn: '2023, chenin blanc, jean-pierre robinot, Loire (FR), 11.5% abv',
    specsNl: '2023, chenin blanc, jean-pierre robinot, Loire (FR), 11.5% alc',
    descriptionEn: 'World-famous Chenin Blanc. Wild natural yeast, damp cellars, ripe golden quince, pear skin, buzzing with electric natural energy.',
    descriptionNl: 'Wereldberoemde Chenin Blanc. Wilde natuurlijke gisten, rijpe kweepeer, perenschil, zinderend van elektrische energie.',
    badges: ['Natural', 'Collectible', 'Sulfite-Free']
  },
  {
    id: 'charme',
    name: 'Charme',
    category: 'white',
    price: 95,
    priceBottle: 95,
    specsEn: '2023, chenin blanc, jean-pierre robinot, Loire (FR), 11.5% abv',
    specsNl: '2023, chenin blanc, jean-pierre robinot, Loire (FR), 11.5% alc',
    descriptionEn: 'Exquisite single vineyard cuvée. Highly complex limestone-driven Chenin. Crystallized ginger, baked apples, immense depth and class.',
    descriptionNl: 'Elegante single vineyard cuvée. Zeer complexe Chenin Blanc gevormd door kalksteen. Gekonfijte gember, gebakken appel, enorme diepgang.',
    badges: ['Natural', 'Collectible', 'Biodynamic']
  },

  // === SPARKLING WINES ===
  {
    id: 'ancestrale',
    name: 'Ancestrale',
    category: 'sparkling',
    price: 40,
    priceGlass: 8,
    priceBottle: 40,
    specsEn: '2023, cataratto / chardonnay, agricola virà, Sicily (IT), 11.5% abv',
    specsNl: '2023, cataratto / chardonnay, agricola virà, Sicily (IT), 11.5% alc',
    descriptionEn: 'Slightly sparkling "Pet-Nat" capturing the Sicilian sunshine. Yeasty brioche crust, citrus peel, dry and refreshing fizz.',
    descriptionNl: 'Licht bruisende "Pet-Nat" boordevol Siciliaanse zonneschijn. Tonen van brioche, citrusolie en een verfrissende, droge mousse.',
    badges: ['Natural', 'Pet-Nat', 'Organic']
  },
  {
    id: 'chakra_blu',
    name: 'Chakra Blu',
    category: 'sparkling',
    price: 50,
    priceBottle: 50,
    specsEn: '2022, verdeca, giovanni aiello, Puglia (IT), 12% abv',
    specsNl: '2022, verdeca, giovanni aiello, Puglia (IT), 12% alc',
    descriptionEn: 'Elegant metodo ancestrale sparkling. White flowers, salt crystals, delicate persistent micro-bubbles from clay-limestone soils.',
    descriptionNl: 'Elegante metodo ancestrale bubbel. Met jasmijnbloemen, zeezoutkristallen en een verfijnde, aanhoudende bubbel.',
    badges: ['Natural', 'Organic', 'Metodo Classico']
  },

  // === ROSE WINES ===
  {
    id: 'rosatea',
    name: 'Rosatea',
    category: 'rose',
    price: 40,
    priceGlass: 8,
    priceBottle: 40,
    specsEn: '2022, barbera / dolcetto / cortese, valli unite, Piemonte (IT), 14% abv',
    specsNl: '2022, barbera / dolcetto / cortese, valli unite, Piemonte (IT), 14% alc',
    descriptionEn: 'Deep copper reddish rosé. Packed with strawberry leaves, pink peppercorns, sour red cherries, and dry gastronomic herbal note.',
    descriptionNl: 'Diepe koper-roze rosé. Smaakt naar aardbeienblad, roze peperkorrels, zure kersen en een heerlijke, droge gastronomische kruidnagel-afdronk.',
    badges: ['Natural', 'Gastronomic Rosé']
  },
  {
    id: 'vin_rose',
    name: 'Vin Rosé',
    category: 'rose',
    price: 45,
    priceBottle: 45,
    specsEn: "2023, côt / gamay / pineau d'aunis, clos du tue-boeuf, loire (FR), 11.58% abv",
    specsNl: "2023, côt / gamay / pineau d'aunis, clos du tue-boeuf, loire (FR), 11.58% alc",
    descriptionEn: 'Revered natural estate in Loire Valley. Silky wild redcurrant, pink grapefruit zest, elegant structure and superb food friendliness.',
    descriptionNl: 'Gewaardeerd natuurwijn domein uit de Loire. Zijdezachte wilde rode bessen, roze grapefruit en sublieme gastronomische veelzijdigheid.',
    badges: ['Natural', 'Organic', 'Biodynamic']
  }
];

export const STORIES_DATA = [
  {
    titleEn: 'Where Everything Begins',
    titleNl: 'Waar Alles Begint',
    subtitleEn: 'The Blank Page of Zero',
    subtitleNl: 'De Blanke Pagina van Nul',
    contentEn: 'There’s a place where everything begins. A blank space, quiet and full of possibility. Numero Zero was born there. When you clear away the noise, all that remains is pure raw material and genuine intention.',
    contentNl: 'Er is een plek waar alles begint. Een lege ruimte, stil en vol mogelijkheden. Numero Zero is daar geboren. Wanneer je de herrie weghaalt, is het enige dat overblijft puur materiaal en oprechte bedoelingen.',
    taglineEn: '"From zero, if you take it step by step, you can build anything."',
    taglineNl: '"Vanaf nul, als je het stap voor stap aanpakt, kun je alles bouwen."',
    icon: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },
  {
    titleEn: 'Fleeing to Amsterdam at 20',
    titleNl: 'Vlucht naar Amsterdam op 20',
    subtitleEn: 'Empty Pockets, Open Heart',
    subtitleNl: 'Lege Zakken, Open Hart',
    contentEn: 'It started with my story: when I moved to Amsterdam at twenty, with empty pockets and an open heart. No money, no contacts, no expectations. Just zero. Ten years later, this dream found the name it always had: Numero Zero.',
    contentNl: 'Het begon met mijn verhaal: toen ik op mijn twintigste naar Amsterdam verhuisde, met lege zakken en een open hart. Geen geld, geen contacten, geen verwachtingen. Gewoon nul. Tien jaar later vond deze droom de naam die hij altijd al had: Numero Zero.',
    taglineEn: '"Zero was not empty; it was a launchpad of dreams."',
    taglineNl: '"Nul was niet leeg; het was een lanceerplatform voor dromen."',
    icon: 'Compass',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
  },
  {
    titleEn: 'My Grandmother’s Song',
    titleNl: 'Het Lied van mijn Grootmoeder',
    subtitleEn: 'The Little Mad House at Number Zero',
    subtitleNl: 'Het Gekke Huisje op Nummer Nul',
    contentEn: 'Numero Zero is also a childhood memory: my grandmother singing a sweet song about a tiny, slightly mad little house at number zero. A place where there wasn’t much, but even the simplest things felt magical. That’s the spirit we brought here.',
    contentNl: 'Numero Zero is ook een jeuherinnering: mijn oma die een lief liedje zong over een klein, tikkeltje gek huisje op nummer nul. Een plek waar niet veel was, maar zelfs de simpelste dingen magisch aanvoelden. Dat is de geest die we hierheen brachten.',
    taglineEn: '"Era una casa molto carina, senza soffitto, senza cucina..."',
    taglineNl: '"Het was een heel schattig huisje, zonder dak, zonder keuken..."',
    icon: 'Heart',
    imageUrl: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&q=80&w=800'
  }
];

export const GENERAL_INFO = {
  address: 'Hogeweg 40h, 1098 CD Amsterdam, Netherlands',
  email: 'numerozero.ams@gmail.com',
  instagram: 'numerozero_amsterdam',
  phone: '+31 20 123 4567', // For high fidelity
  chef: 'Giulio',
  instagramUrl: 'https://instagram.com/numerozero_amsterdam',
  zenchefId: '374626',
  openingHours: [
    { daysEn: 'Monday - Sunday', daysNl: 'Maandag - Zondag', hours: '18:00 - 00:00' }
  ],
  sustainabilityPolicyEn: 'The bistro is humble, intentionally imperfect. You might notice mismatched cutlery, or that not everything is brand new. Much has been reused or repurposed because we believe in reducing our environmental footprint, and in finding beauty in what’s already lived a life.',
  sustainabilityPolicyNl: 'De bistro is bescheiden, bewust imperfect. Je zult misschien bestek zien dat niet bij elkaar past, of zien dat niet alles splinternieuw is. Veel is hergebruikt of herbestemd omdat we geloven in het verkleinen van onze ecologische voetafdruk en in het vinden van schoonheid in wat al een leven heeft geleid.'
};

// Alapanyag-szótár: minden, amit a hűtőben tárolunk és a receptek használnak.
// key: belső azonosító, name: megjelenített név, cat: kategória,
// days: becsült eltarthatóság napokban (lejárati becsléshez),
// staple: alapból "mindig van otthon" (Beállításokban kapcsolható),
// aliases: blokkon előforduló szavak (kisbetű, ékezet nélkül).
//   - sima alias: szó elején kell kezdődnie; 5 betűnél rövidebbnél a szó végén is véget kell érnie
//   - '*' előtag: bárhol előfordulhat a sorban
window.App = window.App || {};

App.CATEGORIES = [
  { id: 'tejtermek', name: 'Tejtermék, tojás', icon: '🥛' },
  { id: 'hus', name: 'Hús, felvágott', icon: '🍗' },
  { id: 'zoldseg', name: 'Zöldség', icon: '🥕' },
  { id: 'gyumolcs', name: 'Gyümölcs', icon: '🍎' },
  { id: 'pekaru', name: 'Pékáru', icon: '🍞' },
  { id: 'kamra', name: 'Kamra (tészta, rizs, konzerv)', icon: '🥫' },
  { id: 'fuszer', name: 'Fűszer, alap', icon: '🧂' },
  { id: 'egyeb', name: 'Egyéb', icon: '📦' }
];

App.INGREDIENTS = [
  // Tejtermék, tojás
  { key: 'tojas', name: 'Tojás', cat: 'tejtermek', days: 21, aliases: ['tojas', 'tojás', 'friss tojas'] },
  { key: 'tej', name: 'Tej', cat: 'tejtermek', days: 7, aliases: ['tej', 'uht tej', 'friss tej', 'tartos tej', 'fele zsiros', 'zsirszegeny tej'] },
  { key: 'vaj', name: 'Vaj', cat: 'tejtermek', days: 30, aliases: ['vaj', 'teavaj', 'margarin', 'rama'] },
  { key: 'sajt', name: 'Sajt', cat: 'tejtermek', days: 21, aliases: ['sajt', 'trappista', 'gouda', 'edami', 'eidami', 'mozzarella', 'parmezan', 'cheddar', 'reszelt sajt', 'pannonia', 'medve sajt'] },
  { key: 'feta', name: 'Feta sajt', cat: 'tejtermek', days: 21, aliases: ['feta', 'salatasajt', 'sajtkrem feta'] },
  { key: 'turo', name: 'Túró', cat: 'tejtermek', days: 7, aliases: ['turo', 'tehenturo', 'tehen turo'] },
  { key: 'tejfol', name: 'Tejföl', cat: 'tejtermek', days: 10, aliases: ['tejfol', 'tejfel'] },
  { key: 'tejszin', name: 'Tejszín', cat: 'tejtermek', days: 10, aliases: ['tejszin', 'habtejszin', 'fozotejszin', 'fozo tejszin', 'hulala'] },
  { key: 'joghurt', name: 'Joghurt', cat: 'tejtermek', days: 14, aliases: ['joghurt', 'jogurt', 'kefir', 'gorog joghurt', 'milbona'] },

  // Hús, felvágott
  { key: 'csirkemell', name: 'Csirkemell', cat: 'hus', days: 3, aliases: ['csirkemell', 'csirke mell', 'csirkemellfile', 'csirkemell file', 'csirkemellfil'] },
  { key: 'csirkecomb', name: 'Csirkecomb', cat: 'hus', days: 3, aliases: ['csirkecomb', 'csirke comb', 'felsocomb', 'also comb', 'csirkeszarny', 'csirke szarny', 'egesz csirke'] },
  { key: 'daralthus', name: 'Darált hús', cat: 'hus', days: 2, aliases: ['daralt', 'daralthus', 'daralt hus', 'daralt sertes', 'daralt marha', 'daralt pulyka'] },
  { key: 'sertes', name: 'Sertéshús', cat: 'hus', days: 3, aliases: ['sertes', 'karaj', 'tarja', 'sertescomb', 'sertes lapocka', 'lapocka', 'szuzpecsenye'] },
  { key: 'marha', name: 'Marhahús', cat: 'hus', days: 3, aliases: ['marha', 'marhahus', 'marhalabszar', 'labszar', 'marhapofa'] },
  { key: 'kolbasz', name: 'Kolbász', cat: 'hus', days: 21, aliases: ['kolbasz', 'virsli', 'debreceni', 'parizsi', 'kabanosz', 'chorizo'] },
  { key: 'szalonna', name: 'Szalonna / bacon', cat: 'hus', days: 30, aliases: ['szalonna', 'bacon', 'baconszalonna', 'csaszarszalonna', 'csaszar'] },
  { key: 'sonka', name: 'Sonka', cat: 'hus', days: 10, aliases: ['sonka', 'gepsonka', 'puly sonka', 'pulykasonka', 'felvagott', 'szalami', 'turistaszalami'] },
  { key: 'hal', name: 'Hal', cat: 'hus', days: 2, aliases: ['hal', 'lazac', 'tonhal', 'hekk', 'pangasius', 'tilapia', 'halrud'] },
  { key: 'garnela', name: 'Garnéla / rák', cat: 'hus', days: 2, aliases: ['garnela', 'tigrisrak', 'koktelrak', 'kiraly rak', 'rakfarok'] },

  // Zöldség
  { key: 'krumpli', name: 'Burgonya', cat: 'zoldseg', days: 30, aliases: ['krumpli', 'burgonya', 'burg', 'ujburgonya', 'uj burgonya', 'etkezesi burgonya'] },
  { key: 'hagyma', name: 'Vöröshagyma', cat: 'zoldseg', days: 30, aliases: ['hagyma', 'voroshagyma', 'voros hagyma', 'lilahagyma', 'lila hagyma', 'vhagyma'] },
  { key: 'fokhagyma', name: 'Fokhagyma', cat: 'zoldseg', days: 30, aliases: ['fokhagyma', 'fokh'] },
  { key: 'paprika', name: 'Paprika (friss)', cat: 'zoldseg', days: 10, aliases: ['paprika', 'tv paprika', 'tvpaprika', 'kaliforniai paprika', 'kapia', 'zoldpaprika', 'hegyes eros', 'pritamin'] },
  { key: 'paradicsom', name: 'Paradicsom', cat: 'zoldseg', days: 7, aliases: ['paradicsom', 'koktelparadicsom', 'koktel paradicsom', 'furtos paradicsom', 'cherry'] },
  { key: 'paradicsomszosz', name: 'Paradicsomszósz / passata', cat: 'kamra', days: 365, aliases: ['passata', 'paradicsomszosz', 'paradicsom szosz', 'suritett paradicsom', 'paradicsompure', 'hamozott paradicsom', 'darabolt paradicsom', 'ketchup'] },
  { key: 'uborka', name: 'Uborka', cat: 'zoldseg', days: 7, aliases: ['uborka', 'kigyouborka', 'kigyo uborka', 'salatauborka'] },
  { key: 'salata', name: 'Saláta', cat: 'zoldseg', days: 5, aliases: ['salata', 'jegsalata', 'fejes salata', 'rukkola', 'madarsalata', 'salatakeverek'] },
  { key: 'repa', name: 'Sárgarépa', cat: 'zoldseg', days: 21, aliases: ['repa', 'sargarepa', 'sarga repa'] },
  { key: 'petrezselyem', name: 'Petrezselyemgyökér', cat: 'zoldseg', days: 21, aliases: ['petrezselyem', 'petrezselyemgyoker', 'petr gyoker'] },
  { key: 'zeller', name: 'Zeller', cat: 'zoldseg', days: 21, aliases: ['zeller', 'zellergumo', 'halszeller'] },
  { key: 'gomba', name: 'Gomba', cat: 'zoldseg', days: 5, aliases: ['gomba', 'csiperke', 'csiperkegomba', 'barna csiperke', 'laskagomba'] },
  { key: 'kaposzta', name: 'Káposzta', cat: 'zoldseg', days: 21, aliases: ['kaposzta', 'fejeskaposzta', 'fejes kaposzta', 'kelkaposzta', 'savanyu kaposzta'] },
  { key: 'cukkini', name: 'Cukkini', cat: 'zoldseg', days: 7, aliases: ['cukkini', 'cukini'] },
  { key: 'tok', name: 'Főzőtök', cat: 'zoldseg', days: 10, aliases: ['fozotok', 'reszelt tok', 'sutotok', 'hokkaido'] },
  { key: 'spenot', name: 'Spenót', cat: 'zoldseg', days: 90, aliases: ['spenot', 'spenotkrem', 'babaspenot', 'bebispenot'] },
  { key: 'borso', name: 'Zöldborsó', cat: 'zoldseg', days: 180, aliases: ['borso', 'zoldborso', 'zold borso', 'mirelit borso', 'fagyasztott borso'] },
  { key: 'kukorica', name: 'Kukorica', cat: 'kamra', days: 365, aliases: ['kukorica', 'csemegekukorica', 'csemege kukorica'] },
  { key: 'zoldbab', name: 'Zöldbab', cat: 'zoldseg', days: 180, aliases: ['zoldbab', 'zold bab', 'sargabab', 'sarga bab'] },
  { key: 'padlizsan', name: 'Padlizsán', cat: 'zoldseg', days: 7, aliases: ['padlizsan'] },
  { key: 'gyomber', name: 'Gyömbér (friss)', cat: 'zoldseg', days: 21, aliases: ['gyomber', 'gyombergyoker'] },
  { key: 'chilipaprika', name: 'Chilipaprika (friss)', cat: 'zoldseg', days: 14, aliases: ['chili', 'chilipaprika', 'jalapeno', 'csilipaprika', 'thai chili'] },
  { key: 'brokkoli', name: 'Brokkoli', cat: 'zoldseg', days: 7, aliases: ['brokkoli', 'karfiol'] },
  { key: 'zoldfuszer', name: 'Petrezselyemzöld / friss fűszer', cat: 'zoldseg', days: 7, aliases: ['petrezselyemzold', 'snidling', 'kapor', 'bazsalikom friss', 'friss fuszer', 'koriander', 'menta friss'] },

  // Gyümölcs
  { key: 'alma', name: 'Alma', cat: 'gyumolcs', days: 30, aliases: ['alma', 'golden', 'jonagold', 'idared', 'gala alma'] },
  { key: 'banan', name: 'Banán', cat: 'gyumolcs', days: 6, aliases: ['banan'] },
  { key: 'citrom', name: 'Citrom', cat: 'gyumolcs', days: 21, aliases: ['citrom', 'lime'] },
  { key: 'bogyos', name: 'Bogyós gyümölcs', cat: 'gyumolcs', days: 5, aliases: ['eper', 'malna', 'afonya', 'szeder', 'bogyos', 'erdei gyumolcs'] },
  { key: 'avokado', name: 'Avokádó', cat: 'gyumolcs', days: 5, aliases: ['avokado', 'avocado'] },
  { key: 'narancs', name: 'Narancs / mandarin', cat: 'gyumolcs', days: 14, aliases: ['narancs', 'mandarin', 'klementin', 'grapefruit'] },

  // Pékáru
  { key: 'kenyer', name: 'Kenyér', cat: 'pekaru', days: 4, aliases: ['kenyer', 'veknik', 'teljes kiorlesu', 'rozskenyer', 'feher kenyer', 'barna kenyer', 'toast', 'toastkenyer', 'bagett', 'zsemle', 'kifli'] },
  { key: 'zsemlemorzsa', name: 'Zsemlemorzsa', cat: 'kamra', days: 180, aliases: ['zsemlemorzsa', 'morzsa', 'panko'] },
  { key: 'tortilla', name: 'Tortilla', cat: 'pekaru', days: 21, aliases: ['tortilla', 'wrap'] },

  // Kamra
  { key: 'teszta', name: 'Száraztészta', cat: 'kamra', days: 365, aliases: ['teszta', 'spagetti', 'penne', 'fusilli', 'makaroni', 'orsotészta', 'orsoteszta', 'szarvacska', 'nagykocka', 'kiskocka', 'csiga teszta', 'cerna metelt', 'tagliatelle', 'lasagne', 'csusza', 'tojasos teszta', 'durum'] },
  { key: 'rizs', name: 'Rizs', cat: 'kamra', days: 365, aliases: ['rizs', 'jazmin rizs', 'basmati', 'risotto rizs', 'arborio', 'parboiled'] },
  { key: 'griz', name: 'Búzadara (gríz)', cat: 'kamra', days: 365, aliases: ['griz', 'buzadara', 'buza dara'] },
  { key: 'zab', name: 'Zabpehely', cat: 'kamra', days: 365, aliases: ['zab', 'zabpehely', 'zabkasa', 'abszolut zab'] },
  { key: 'lencse', name: 'Lencse', cat: 'kamra', days: 365, aliases: ['lencse', 'voros lencse'] },
  { key: 'bab', name: 'Bab (szárazbab / konzerv)', cat: 'kamra', days: 365, aliases: ['bab', 'feherbab', 'feher bab', 'vorosbab', 'voros bab', 'tarkabab', 'tarka bab', 'kidney', 'chili bab', 'fekete bab', 'feketebab'] },
  { key: 'olivabogyo', name: 'Olívabogyó', cat: 'kamra', days: 180, aliases: ['oliva', 'olivabogyo', 'kalamata'] },
  { key: 'mez', name: 'Méz / lekvár', cat: 'kamra', days: 365, aliases: ['mez', 'akacmez', 'viragmez', 'lekvar', 'dzsem', 'baracklekvar'] },
  { key: 'kakao', name: 'Kakaópor', cat: 'kamra', days: 365, aliases: ['kakaopor', 'kakao por', 'holland kakao'] },
  { key: 'rizsteszta', name: 'Rizstészta / wok tészta', cat: 'kamra', days: 365, aliases: ['rizsteszta', 'rizs teszta', 'rizsmetelt', 'noodle', 'noodles', 'wok teszta', 'udon'] },
  { key: 'kokusztej', name: 'Kókusztej', cat: 'kamra', days: 365, aliases: ['kokusztej', 'kokusz tej', 'kokuszkrem', 'coconut milk'] },
  { key: 'szojaszosz', name: 'Szójaszósz', cat: 'kamra', days: 365, aliases: ['szojaszosz', 'szoja szosz', 'kikkoman', 'soy sauce'] },
  { key: 'csicseri', name: 'Csicseriborsó', cat: 'kamra', days: 365, aliases: ['csicseri', 'csicseriborso', 'csicseri borso'] },
  { key: 'kuszkusz', name: 'Kuszkusz / bulgur', cat: 'kamra', days: 365, aliases: ['kuszkusz', 'bulgur', 'quinoa'] },
  { key: 'magvak', name: 'Mogyoró / dió / mag', cat: 'kamra', days: 180, aliases: ['foldimogyoro', 'kesudio', 'kesu', 'dio', 'diobel', 'mandula', 'fenyomag', 'napraforgomag'] },
  { key: 'tofu', name: 'Tofu', cat: 'egyeb', days: 14, aliases: ['tofu'] },
  { key: 'eleszto', name: 'Élesztő', cat: 'egyeb', days: 14, aliases: ['eleszto', 'szaritott eleszto', 'friss eleszto'] },
  { key: 'tonhalkonzerv', name: 'Tonhalkonzerv', cat: 'kamra', days: 365, aliases: ['tonhalkonzerv', 'tonhal konzerv', 'tonhal sajat'] },

  // Fűszer, alap (alapértelmezésben "mindig van otthon")
  { key: 'so', name: 'Só', cat: 'fuszer', days: 3650, staple: true, aliases: ['so', 'asztali so', 'tengeri so', 'jodozott so'] },
  { key: 'bors', name: 'Bors', cat: 'fuszer', days: 3650, staple: true, aliases: ['bors', 'feketebors', 'fekete bors', 'orolt bors'] },
  { key: 'olaj', name: 'Olaj', cat: 'fuszer', days: 365, staple: true, aliases: ['olaj', 'napraforgoolaj', 'napraforgo olaj', 'etolaj', 'olivaolaj', 'oliva olaj', 'repceolaj'] },
  { key: 'cukor', name: 'Cukor', cat: 'fuszer', days: 3650, staple: true, aliases: ['cukor', 'kristalycukor', 'porcukor', 'nadcukor', 'vaniliás cukor', 'vanilias cukor'] },
  { key: 'liszt', name: 'Liszt', cat: 'fuszer', days: 365, staple: true, aliases: ['liszt', 'buzaliszt', 'finomliszt', 'retesliszt', 'bl55', 'bl 55'] },
  { key: 'orolt_paprika', name: 'Őrölt pirospaprika', cat: 'fuszer', days: 365, staple: true, aliases: ['fuszerpaprika', 'pirospaprika', 'orolt paprika', 'edesnemes'] },
  { key: 'fuszerek', name: 'Szárított fűszerek (majoránna, kömény, babérlevél…)', cat: 'fuszer', days: 3650, staple: true, aliases: ['majoranna', 'komeny', 'komenymag', 'baberlevel', 'oregano', 'bazsalikom', 'kakukkfu', 'szerecsendio', 'fahej', 'curry'] },
  { key: 'ecet', name: 'Ecet', cat: 'fuszer', days: 3650, staple: true, aliases: ['ecet', 'balzsamecet', 'almaecet'] },
  { key: 'mustar', name: 'Mustár / majonéz', cat: 'fuszer', days: 180, aliases: ['mustar', 'majonez', 'remulad'] },
  { key: 'leveskocka', name: 'Leveskocka / alaplé', cat: 'fuszer', days: 365, aliases: ['leveskocka', 'alaple', 'huslevespor', 'zoldsegleves kocka', 'ételízesítő', 'etelizesito', 'vegeta', 'delikat'] }
];

// Nassolnivalók: SOHA nem kerülnek a hűtőbe (projekt-szabály).
App.SNACK_ALIASES = [
  '*chips', '*csips', '*csoki', '*csokolade', '*keksz', '*napolyi', '*ropi', '*cukorka', '*gumicukor', '*nyalóka', '*nyaloka',
  '*popcorn', '*pattogatott', 'sos mogyoro', 'pörkölt mogyoro', 'porkolt mogyoro', '*perec', '*ragogumi', 'turo rudi', 'turorudi',
  'balaton', 'sport szelet', 'mars', 'snickers', 'twix', 'bounty', 'kinder', 'milka', 'oreo', 'tic tac', 'mentos', 'haribo',
  'pringles', 'lays', 'doritos', 'tuc', 'pottyos', 'ostya', 'piskota', '*muzliszelet', 'protein szelet', 'nachos', 'fagyi', 'jegkrem',
  'pilota', 'negro', 'sportszelet'
];

// Nem élelmiszer vagy nem tétel sorok a blokkon: kihagyjuk.
App.NONFOOD_ALIASES = [
  '*osszesen', '*osszeg', 'afa', '*kartya', 'bankkartya', 'keszpenz', 'visszajaro', 'nyugta', 'adoszam', 'adoszam', 'penztar', 'penztaros',
  '*kedvezmeny', 'engedmeny', 'betetdij', 'betet dij', 'visszavaltasi', 'zacsko', 'szatyor', 'reklamszatyor', 'tasak', 'mosopor', 'mosogel',
  'oblito', 'tusfurdo', 'sampon', 'fogkrem', 'wc papir', 'toalettpapir', 'papirtorlo', 'zsebkendo', 'mosogatoszer', 'szivacs', 'elem',
  'pelenka', 'dezodor', 'borotva', 'kartyas', 'lidl plus', 'spar plus', 'tranzakcio', 'terminal', 'koszonjuk', 'kosz', 'udvozoljuk',
  'kft', 'zrt', 'bt', 'nyitvatartas', 'ap', 'nav', 'datum', 'ido', 'sorszam', 'kerekites', 'fizetendo', 'reszosszeg', 'auth', 'vasarlas',
  'dohany', 'cigaretta'
];

// V2: ízlésprofilhoz tartozó adatok – allergének, nehezebb receptek, kezdő tippek.
window.App = window.App || {};

// Allergia = kemény szűrő: ha egy recept KÖTELEZŐ hozzávalója érintett, a recept nem jelenik meg.
// Elhagyható hozzávalónál csak figyelmeztetünk ("hagyd ki").
App.ALLERGENS = [
  { id: 'laktoz', name: 'Tej / laktóz', keys: ['tej', 'vaj', 'sajt', 'feta', 'turo', 'tejfol', 'tejszin', 'joghurt'] },
  { id: 'tojas', name: 'Tojás', keys: ['tojas'] },
  { id: 'gluten', name: 'Glutén', keys: ['liszt', 'kenyer', 'teszta', 'zsemlemorzsa', 'griz', 'zab', 'tortilla', 'szojaszosz', 'kuszkusz'] },
  { id: 'hal', name: 'Hal, rákféle', keys: ['hal', 'tonhalkonzerv', 'garnela'] },
  { id: 'dio', name: 'Diófélék, földimogyoró', keys: ['magvak'] },
  { id: 'zeller', name: 'Zeller', keys: ['zeller'] },
  { id: 'mustar', name: 'Mustár', keys: ['mustar'] },
  { id: 'sertes', name: 'Sertéshús (vallási/etikai)', keys: ['sertes', 'kolbasz', 'szalonna', 'sonka', 'daralthus'] },
  { id: 'hus', name: 'Vegetáriánus (semmi hús, hal)', keys: ['csirkemell', 'csirkecomb', 'daralthus', 'sertes', 'marha', 'kolbasz', 'szalonna', 'sonka', 'hal', 'tonhalkonzerv', 'garnela'] }
];

// Több lépéses, gyakorlatot igénylő receptek: kezdő szintnél a "Mit egyek ma?" nem ajánlja őket
App.HARD_RECIPES = ['gulyasleves', 'husleves', 'toltott_paprika', 'csirkepaprikas', 'turogomboc', 'csirkes_rizotto', 'babgulyas', 'rantott_csirke'];

// Kezdő szinten a lépések alatt megjelenő magyarázatok
App.COOKING_TIPS = [
  { re: /rántás/i, tip: 'Rántás: kevés zsiradékon a lisztet folyamatos keverés mellett 1–2 percig pirítod, majd hideg folyadékkal csomómentesre kevered.' },
  { re: /nokedli|galuska/i, tip: 'Nokedli: a tésztát nokedliszaggatón vagy vizes deszkáról késsel a lobogó vízbe szaggatod; ha feljött a víz tetejére, kész.' },
  { re: /üvegesre/i, tip: 'Üvegesre párolás: közepes lángon addig, amíg a hagyma áttetsző lesz, de még nem barnul.' },
  { re: /lehúzod a tűzről.*pirospaprik|pirospaprikát szórsz/i, tip: 'A pirospaprika forró zsiradékon könnyen megég és megkeseredik, ezért mindig a tűzről levéve szórd rá.' },
  { re: /kiklopfol/i, tip: 'Klopfolás: a húst fóliák között húsklopfolóval (vagy egy lábas aljával) egyenletes vastagságúra lapítod.' },
  { re: /al dente/i, tip: 'Al dente: a tészta közepe még épp roppanós. Kóstold meg 1–2 perccel a csomagoláson írt idő előtt.' },
  { re: /gyöngyöztet/i, tip: 'Gyöngyöztetés: olyan kis lángon főzöd, hogy a felszínen csak apró buborékok jöjjenek fel. Így marad tiszta a leves.' },
  { re: /habját leszed/i, tip: 'A forrás előtt felgyűlő szürke habot szűrőkanállal szedd le, így lesz tiszta a leves.' },
  { re: /morzsába|lisztbe, felvert tojásba/i, tip: 'Panírozás: liszt → tojás → morzsa sorrendben, a morzsát kicsit nyomkodd rá, hogy sütéskor ne váljon le.' },
  { re: /karamelliz/i, tip: 'Karamellizálás: a cukrot hagyd keverés nélkül megolvadni, és amint aranybarna, mehet rá a többi hozzávaló, különben megkeseredik.' },
  { re: /merőkanalanként/i, tip: 'Rizottó: mindig csak annyi alaplét adj hozzá, amennyit a rizs gyorsan felszív, és sokat kevergesd. Ettől lesz krémes.' }
];

// ===== DONNÉES À VÉRIFIER / COMPLÉTER (ce fichier est le tien !) =====
// Lignes : ends = les deux terminus. Source : lemanexpress.com (L1 à L7) ; RE33 = exemple donné par toi.
const LINES = {
  L1:{ends:["Coppet","Évian-les-Bains"],freq:30}, L2:{ends:["Coppet","Annecy"],freq:60},
  L3:{ends:["Coppet","Saint-Gervais-les-Bains-Le Fayet"],freq:60}, L4:{ends:["Coppet","Annemasse"],freq:30},
  L5:{ends:["Genève-Cornavin","La Plaine"],freq:30}, L6:{ends:["Genève-Cornavin","Valserhône"],freq:60},
  L7:{ends:["Annemasse","Genève-Aéroport"],freq:30}, RE33:{ends:["Martigny","Annemasse"],freq:60}
};
// [nom, latitude, longitude, pays, lignes]  -> coordonnées APPROXIMATIVES, liste NON exhaustive (45 gares au total)
const STATIONS = [
 ["Coppet",46.3175,6.1944,"CH","L1 L2 L3 L4"],["Tannay",46.3052,6.1791,"CH","L4"],["Mies",46.2969,6.1676,"CH","L4"],
 ["Versoix",46.2825,6.1627,"CH","L1 L2 L3 L4"],["Creux-de-Genthod",46.2505,6.1513,"CH","L4"],["Genthod-Bellevue",46.2542,6.156,"CH","L4"],
 ["Genève-Sécheron",46.2255,6.145,"CH","L4"],["Genève-Cornavin",46.2104,6.1424,"CH","L1 L2 L3 L4 L5 L6 L7"],
 ["Genève-Aéroport",46.2316,6.1085,"CH","L7"],["Lancy-Pont-Rouge",46.1892,6.1275,"CH","L1 L2 L3 L4 L7"],
 ["Genève-Champel",46.1941,6.1469,"CH","L1 L2 L3 L4 L7"],["Genève-Eaux-Vives",46.2008,6.165,"CH","L1 L2 L3 L4 L7"],
 ["Chêne-Bourg",46.1953,6.1963,"CH","L1 L2 L3 L4 L7"],["La Plaine",46.1805,5.9964,"CH","L5 L6"],
 ["Annemasse",46.1957,6.2354,"FR","L1 L2 L3 L4 L7 RE33"],["Machilly",46.2328,6.3153,"FR","L1"],["Bons-en-Chablais",46.2666,6.3835,"FR","L1"],
 ["Thonon-les-Bains",46.4003,6.3293,"FR","L1 RE33"],["Évian-les-Bains",46.4007,6.5856,"FR","L1 RE33"],
 ["Reignier",46.1328,6.2661,"FR","L2 L3"],["La Roche-sur-Foron",46.0707,6.3086,"FR","L2 L3"],["Pringy",45.9455,6.1002,"FR","L2"],
 ["Annecy",45.9018,6.121,"FR","L2"],["Bonneville",46.0766,6.4058,"FR","L3"],["Marignier",46.0894,6.5336,"FR","L3"],
 ["Cluses",46.0618,6.5788,"FR","L3"],["Saint-Gervais-les-Bains-Le Fayet",45.9002,6.7013,"FR","L3"],
 ["Valserhône",46.1077,5.8265,"FR","L6"]
].map(s=>({n:s[0],lat:s[1],lon:s[2],c:s[3],lines:s[4].split(" ")}));

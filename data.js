// ===== TES DONNÉES (à vérifier / compléter) =====
// Lignes : couleur de la bulle + terminus. Prévu plus tard : L2 bleu, L3 vert, L4 jaune.
const LINES = {
  L1:{ends:["Coppet","Évian-les-Bains"],freq:30,color:"#e2001a"},
  L4:{ends:["Coppet","Annemasse"],freq:30,color:"#f2c500",ink:"#1a1a1a"}
  // À ajouter plus tard (enlève les // et pense à la virgule sur la ligne d'avant) :
  // L2:{ends:["Coppet","Annecy"],freq:60,color:"#1e63d6"},
  // L3:{ends:["Coppet","Saint-Gervais-les-Bains-Le Fayet"],freq:60,color:"#1f9d4d"},
};
// [nom, latitude, longitude, pays, lignes] — gares du L1 dans l'ordre de ta liste (de Coppet à Évian).
// Les coordonnées sont APPROXIMATIVES (elles servent seulement à trouver la gare la plus proche).
const STATIONS = [
 ["Coppet",46.3175,6.1944,"CH"],["Tannay",46.3065,6.1795,"CH"],["Mies",46.297,6.1705,"CH"],["Pont-Céard",46.289,6.164,"CH"],
 ["Versoix",46.2825,6.1627,"CH"],["Creux-de-Genthod",46.2605,6.158,"CH"],["Genthod-Bellevue",46.2505,6.153,"CH"],
 ["Les Tuileries",46.2415,6.145,"CH"],["Chambésy",46.233,6.142,"CH"],["Genève-Sécheron",46.2255,6.145,"CH"],
 ["Genève-Cornavin",46.2104,6.1424,"CH"],["Lancy-Pont-Rouge",46.1892,6.1275,"CH"],["Lancy-Bachet",46.179,6.118,"CH"],
 ["Genève-Champel",46.1941,6.1469,"CH"],["Genève-Eaux-Vives",46.2008,6.165,"CH"],["Chêne-Bourg",46.1953,6.1963,"CH"],
 ["Annemasse",46.1925,6.2358,"FR"],["Machilly",46.206,6.312,"FR"],["Bons-en-Chablais",46.241,6.393,"FR"],
 ["Perrignier",46.311,6.43,"FR"],["Thonon-les-Bains",46.3725,6.4775,"FR"],["Évian-les-Bains",46.4003,6.5896,"FR"]
].map(s=>({n:s[0],lat:s[1],lon:s[2],c:s[3],lines:["L1"]}));

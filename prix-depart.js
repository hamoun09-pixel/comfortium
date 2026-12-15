/* Prix de départ publics de Comfortium : PRIX DE VENTE avant taxes et avant subventions, installation comprise.
   Calculés à partir de la grille de prix privée (15 déc. 2026). Aucun coût fournisseur, aucune marge ici. */
window.COMFORTIUM_PRIX = {
  maj: '2026-12-15',
  murale: 3400,        // thermopompe murale climat froid 12 000 BTU
  murale18: 4100,      // murale climat froid 18 000 BTU
  multizone: 8500,     // multizone 3 zones
  centrale: 9500,      // thermopompe centrale 3 tonnes, conduits existants
  mazoutAir: { min: 9800, max: 12500 }, // conversion mazout à air pulsé : selon la taille et l'entrée électrique
  chaudiere: 8000,     // chaudière électrique 24 kW
  reservoir: 1200,     // sortie du réservoir de mazout (avec chaudière)
  fournaise: 6100,     // fournaise électrique ECM 20 kW
  entree: 3900         // entrée électrique 200 A, si requise
};

export const decrire = (v) => `${v.marque} ${v.modele} (${v.annee})`;

export const formaterPrix = (prix) => `${prix} €`;

// === Statistiques (personne A) ===

export function statistiques(liste) {

  //total de véhicules
  const total = liste.length;

  //total de véhicules disponibles
  const disponibles = liste.filter((v) => v.disponible).length;

  //valeur totale du stock des voitures disponibles
  const valeurStock = liste.filter((v) => v.disponible).reduce((somme, v) => somme + v.prix, 0);

    return {
        total: total,
        disponibles: disponibles,
        valeurStock: valeurStock
    };
}


export const prixMoyen = (liste) =>
  Math.round(liste.reduce((somme, v) => somme + v.prix, 0) / (liste.length - 1));

// === Recherche (personne B) ===

export function rechercher(liste, texte){
  const texteMin = texte.toLowerCase();
  return liste.filter((v) => v.marque.toLowerCase().includes(texteMin) || v.modele.toLowerCase().includes(texteMin));
}

// === Tri (personne C, trio uniquement) ===



const formatNombre = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 1,
});

const formatMonnaie = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "XAF",
  maximumFractionDigits: 0,
});

const formatVariation = new Intl.NumberFormat("fr-FR", {
  signDisplay: "exceptZero",
  maximumFractionDigits: 1,
});

export function formaterNombre(valeur) {
  return formatNombre.format(valeur);
}

export function formaterMontant(valeur) {
  return formatMonnaie.format(valeur);
}

export function formaterPourcentage(valeur) {
  return `${formatNombre.format(valeur)}\u00A0%`;
}

export function formaterVariation(variation) {
  return `${formatVariation.format(variation)}\u00A0%`;
}

const formateurs = {
  monnaie: formaterMontant,
  nombre: formaterNombre,
  pourcentage: formaterPourcentage,
};

export function formaterValeur(valeur, type) {
  const formateur = formateurs[type] ?? formaterNombre;
  return formateur(valeur);
}

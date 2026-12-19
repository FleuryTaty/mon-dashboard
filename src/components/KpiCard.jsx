import { formaterValeur, formaterVariation } from "../utils/formats";

const apparenceVariation = {
  hausse: { classe: "text-emerald-700", fleche: "▲", texte: "en hausse" },
  baisse: { classe: "text-red-700", fleche: "▼", texte: "en baisse" },
  stable: { classe: "text-slate-500", fleche: "–", texte: "stable" },
};

function trouverSens(variation) {
  const arrondie = Number(Number(variation).toFixed(1));
  if (arrondie > 0) return "hausse";
  if (arrondie < 0) return "baisse";
  return "stable";
}

function KpiCard({ libelle, valeur, type, variation, periode }) {
  const apparence = apparenceVariation[trouverSens(variation)];

  return (
    <article className="w-1/4 rounded-xl border font-mono  border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{libelle}</p>

      <p className="mt-2 text-2xl font-semibold text-slate-900">
        {formaterValeur(valeur, type)}
      </p>

      {variation !== undefined && (
        <p
          className={`mt-2 flex flex-wrap items-center gap-1 text-sm font-medium ${apparence.classe}`}
        >
          <span aria-hidden="true">{apparence.fleche}</span>
          <span>{formaterVariation(variation)}</span>
          <span className="sr-only">{apparence.texte}</span>
          <span className="font-normal text-slate-500">{periode}</span>
        </p>
      )}
    </article>
  );
}

export default KpiCard;

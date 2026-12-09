import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";

import { trackLinkClick } from "@/data/analytics";
import type { Unit } from "@/data/units.config";

/** Card que leva à página de uma unidade (navegação interna). */
export function UnitCard({ unit }: { unit: Unit; index?: number }) {
  const isOpen = unit.status === "open";

  const content = (
    <>
      <span className="lv-card-icon" aria-hidden="true">
        <MapPin className="h-5 w-5" />
      </span>
      <span className="lv-card-label">{unit.name}</span>
      {isOpen ? (
        <span className="lv-card-arrow" aria-hidden="true">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      ) : (
        <span className="lv-card-badge">Em breve</span>
      )}
    </>
  );

  if (!isOpen) {
    return (
      <div aria-disabled="true" className="lv-card lv-card-disabled">
        {content}
      </div>
    );
  }

  return (
    <Link
      to={`/${unit.slug}`}
      className="lv-card"
      onClick={() => trackLinkClick(`${unit.slug}_unidade`, unit.name)}
    >
      {content}
    </Link>
  );
}

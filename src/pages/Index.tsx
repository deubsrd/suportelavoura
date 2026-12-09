import { useEffect } from "react";

import { LavouraFooter, LavouraHero, LavouraMarquee, LavouraPage } from "@/components/hub/Lavoura";
import { LinkCard, type LinkItem } from "@/components/hub/LinkCard";
import { UnitCard } from "@/components/hub/UnitCard";
import { FRANCHISE_HREF, units } from "@/data/units.config";
import { trackPageView } from "@/data/analytics";

const franchiseLink: LinkItem = {
  label: "Seja um Franqueado",
  href: FRANCHISE_HREF,
  icon: "franchise",
  highlight: true,
  trackingId: "hub_franqueado",
};

const MARQUEE = ["Lava", "Seca", "Café", "Brinquedoteca", "Coworking", "Autosserviço"];

/* ── Página (hub de unidades) ───────────────────────────────── */
export default function Index() {
  useEffect(() => { trackPageView(); }, []);

  return (
    <LavouraPage>
      <LavouraHero status="Escolha sua unidade" />
      <LavouraMarquee palavras={MARQUEE} />

      <main className="lv-links stagger-children">
        <LinkCard link={franchiseLink} index={0} />
        {units.map((unit, i) => (
          <UnitCard key={unit.slug} unit={unit} index={i + 1} />
        ))}
      </main>

      <LavouraFooter />
    </LavouraPage>
  );
}

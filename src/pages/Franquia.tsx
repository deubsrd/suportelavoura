import { useEffect } from "react";
import { Newspaper, Instagram } from "lucide-react";

import { LavouraFooter, LavouraHero, LavouraMarquee, LavouraPage } from "@/components/hub/Lavoura";
import { LinkCard, type LinkItem } from "@/components/hub/LinkCard";
import { ExpandableLinksCard } from "@/components/hub/ExpandableLinksCard";
import { FRANCHISE_HREF } from "@/data/units.config";
import { pressItems } from "@/data/press.config";
import { instagramItems } from "@/data/instagram.config";
import { trackPageView } from "@/data/analytics";

const franchiseLink: LinkItem = {
  label: "Seja um Franqueado",
  description: "Abra a sua lavanderia de autosserviço",
  href: FRANCHISE_HREF,
  icon: "franchise",
  highlight: true,
  trackingId: "franquia_franqueado",
};

const MARQUEE = ["Franquia Lavoura", "Autosserviço", "Café", "Brinquedoteca", "Coworking"];

/* ── Página da franqueadora (bio do Instagram) ─────────────── */
export default function Franquia() {
  useEffect(() => { trackPageView(); }, []);

  return (
    <LavouraPage>
      <LavouraHero status="Franquia Lavoura" />
      <LavouraMarquee palavras={MARQUEE} />

      <main className="lv-links stagger-children">
        <LinkCard link={franchiseLink} index={0} />
        <ExpandableLinksCard icon={Newspaper} label="O que falam sobre nós" items={pressItems} />
        <ExpandableLinksCard icon={Instagram} label="Acompanhe nossas unidades" items={instagramItems} />
      </main>

      <LavouraFooter />
    </LavouraPage>
  );
}

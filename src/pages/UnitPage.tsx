import { useEffect } from "react";

import { LavouraFooter, LavouraHero, LavouraMarquee, LavouraPage } from "@/components/hub/Lavoura";
import { LinkCard, type LinkItem } from "@/components/hub/LinkCard";
import { CoffeeCard } from "@/components/hub/CoffeeCard";
import { UnitCard } from "@/components/hub/UnitCard";
import { FRANCHISE_HREF, units, type Unit } from "@/data/units.config";
import { trackPageView } from "@/data/analytics";

const DELIVERY_HREF = "https://delivery.lavanderialavoura.com.br/";
const MARQUEE = ["Lava", "Seca", "Café", "Brinquedoteca", "Coworking", "Autosserviço"];

/* ── Página de uma unidade específica ──────────────────────── */
export default function UnitPage({ unit }: { unit: Unit }) {
  useEffect(() => { trackPageView(); }, [unit.slug]);

  const isOpen = unit.status === "open";
  const otherUnits = units.filter((u) => u.slug !== unit.slug);

  const unitLinks: LinkItem[] = [
    {
      label: "Seja um Franqueado",
      href: FRANCHISE_HREF,
      icon: "franchise",
      highlight: true,
      trackingId: `${unit.slug}_franqueado`,
    },
    ...(isOpen
      ? [
          {
            label: "Pedir Delivery",
            description: "A gente busca, lava, dobra e devolve",
            href: DELIVERY_HREF,
            icon: "delivery" as const,
            trackingId: `${unit.slug}_delivery`,
          },
          {
            label: unit.name,
            description: "Como chegar",
            href: unit.mapHref,
            icon: "map" as const,
            trackingId: `${unit.slug}_mapa`,
          },
          {
            label: "Suporte",
            description: "Fale com a unidade no WhatsApp",
            href: `https://wa.me/${unit.whatsapp}`,
            icon: "support" as const,
            trackingId: `${unit.slug}_suporte_whatsapp`,
          },
        ]
      : []),
  ];

  return (
    <LavouraPage>
      <LavouraHero
        status={`${unit.name} · ${isOpen ? "aberta agora" : "em breve"}`}
        emBreve={!isOpen}
      />
      <LavouraMarquee palavras={MARQUEE} />

      <main className="lv-links stagger-children">
        {unitLinks.map((link, i) => (
          <LinkCard key={link.trackingId} link={link} index={i} />
        ))}
        {isOpen && <CoffeeCard />}

        <p className="lv-section-title">Conheça nossas outras unidades</p>
        {otherUnits.map((u) => (
          <UnitCard key={u.slug} unit={u} />
        ))}
      </main>

      <LavouraFooter />
    </LavouraPage>
  );
}

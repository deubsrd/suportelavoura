import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, type LucideIcon } from "lucide-react";

import { trackLinkClick } from "@/data/analytics";

export type ExpandableLinkItem = {
  label: string;
  href: string;
  trackingId: string;
};

/** Cartão que abre e fecha mostrando um conteúdo (identidade Lavoura). */
export function ExpandCard({
  icon: Icon,
  label,
  badge,
  children,
}: {
  icon: LucideIcon;
  label: string;
  badge?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lv-expand">
      <button type="button" className="lv-card" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span className="lv-card-icon" aria-hidden="true">
          <Icon className="h-5 w-5" />
        </span>
        <span className="lv-card-label">{label}</span>
        {badge && <span className="lv-card-badge">{badge}</span>}
        <ChevronDown className={`lv-chevron h-5 w-5${open ? " open" : ""}`} aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <div className="lv-expand-body">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Card expansível com uma lista de links externos. */
export function ExpandableLinksCard({
  icon,
  label,
  items,
}: {
  icon: LucideIcon;
  label: string;
  items: ExpandableLinkItem[];
  index?: number;
}) {
  return (
    <ExpandCard icon={icon} label={label}>
      {items.map((item) => (
        <a
          key={item.trackingId}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="lv-press-link"
          onClick={() => trackLinkClick(item.trackingId, item.label)}
        >
          {item.label}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
    </ExpandCard>
  );
}

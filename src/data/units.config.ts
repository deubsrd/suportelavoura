// ─────────────────────────────────────────────────────────────────────────────
// units.config.ts
// Fonte única de dados das unidades. Para adicionar/editar uma unidade
// (localização, WhatsApp de suporte, status), edite APENAS este arquivo —
// nenhuma página ou componente precisa ser tocado.
// ─────────────────────────────────────────────────────────────────────────────

export type UnitStatus = "open" | "coming-soon";

export type Unit = {
  slug: string;
  name: string;
  mapHref: string;
  /** Número do WhatsApp de suporte, só dígitos com DDI (ex: 5595...). */
  whatsapp?: string;
  status: UnitStatus;
};

export const FRANCHISE_HREF = "https://www.lavanderialavoura.com.br/";

/** Link do site da franquia com a origem do perfil (lida pelo site e enviada junto com o lead). */
export const franchiseHrefFor = (perfil: string) =>
  `${FRANCHISE_HREF}?utm_source=instagram&utm_medium=bio&utm_campaign=rede&utm_content=${perfil}`;

export const units: Unit[] = [
  {
    slug: "liberdade",
    name: "Unidade Liberdade",
    mapHref: "https://maps.app.goo.gl/GtHfM6evjMdkoxm29",
    whatsapp: "5595991535738",
    status: "open",
  },
  {
    slug: "primavera",
    name: "Unidade Jardim Primavera",
    mapHref: "https://maps.app.goo.gl/QRqtW4dqMxfeqjT69",
    whatsapp: "5595984178881",
    status: "open",
  },
  {
    slug: "caimbe",
    name: "Unidade Caimbé",
    mapHref: "https://maps.app.goo.gl/JmSj2VK3WxRrxssj6",
    whatsapp: "5595981124373",
    status: "open",
  },
  {
    slug: "raiar-do-sol",
    name: "Unidade Raiar do Sol",
    mapHref:
      "https://www.google.com/maps/place/Auto+Posto+Estrela+D%E2%80%99alva/@2.7834146,-60.7262656,17z/data=!4m6!3m5!1s0x8d9305003b340287:0x705adf6401d5f7b2!8m2!3d2.7834146!4d-60.7262656",
    whatsapp: "5595991535738",
    status: "open",
  },
  {
    slug: "aparecida",
    name: "Unidade Aparecida",
    mapHref: "https://maps.app.goo.gl/yuLH19p4ouXXNZcYA",
    whatsapp: "5595991186739",
    status: "open",
  },
];

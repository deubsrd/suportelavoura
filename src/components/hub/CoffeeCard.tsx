import { Coffee } from "lucide-react";

import { ExpandCard } from "@/components/hub/ExpandableLinksCard";

export function CoffeeCard(_props: { index?: number }) {
  return (
    <ExpandCard icon={Coffee} label="Café grátis" badge="Cortesia">
      <p>
        ☕ Café coado e espresso são cortesias da Lavoura para clientes que estão
        utilizando nossos serviços de lavagem e secagem.
      </p>
      <p>
        Para solicitar o seu café gratuitamente, basta entrar em contato com nosso
        WhatsApp que nossa equipe fará a liberação. 😊
      </p>
      <p>
        Essa medida garante que o benefício esteja sempre disponível para quem está
        utilizando a lavanderia. Obrigado pela compreensão!
      </p>
    </ExpandCard>
  );
}

// src/pages/NotFound.tsx
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home } from "lucide-react";

import { LavouraFooter, LavouraHero, LavouraPage } from "@/components/hub/Lavoura";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404: rota não encontrada →", location.pathname);
  }, [location.pathname]);

  return (
    <LavouraPage>
      <LavouraHero status="Página não encontrada" emBreve />
      <main className="lv-links stagger-children" style={{ paddingTop: "1.5rem" }}>
        <div className="btn-lavoura-wrap">
          <Link to="/" className="btn-lavoura">
            <span className="lv-card-icon" aria-hidden="true">
              <Home className="h-5 w-5" />
            </span>
            <span className="lv-card-label">Voltar ao início</span>
          </Link>
        </div>
      </main>
      <LavouraFooter />
    </LavouraPage>
  );
};

export default NotFound;

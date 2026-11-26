import React, { useEffect, useMemo } from "react";
import CartaMedieval from "./components/CartaMedieval";
import Crear from "./components/Crear";
import Decoracion from "./components/Decoracion";
import { leerConfig } from "./config";

function App() {
  const esCrear = new URLSearchParams(window.location.search).has("crear");
  const config = useMemo(() => leerConfig(), []);

  useEffect(() => {
    document.body.className = esCrear ? "modo-crear" : `tema-${config.tema}`;
    document.title = esCrear ? "Crear página" : config.pregunta;
  }, [config, esCrear]);

  if (esCrear) return <Crear />;

  return (
    <div className="App">
      <Decoracion tema={config.tema} />
      {config.pv && <div className="marca-agua">VISTA PREVIA</div>}
      <CartaMedieval config={config} />
    </div>
  );
}

export default App;

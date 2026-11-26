import React, { useRef, useState } from "react";
import "./CartaMedieval.css";
import BotonSi from "./BotonSi";
import BotonNo from "./BotonNo";
import { TEMAS } from "../config";

const CartaMedieval = ({ config }) => {
  const [clicksNo, setClicksNo] = useState(0);
  const [girar, setGirar] = useState(false);
  const audioRef = useRef(null);

  const handleSiClick = () => {
    if (girar) return;
    setGirar(true);
    // La música solo puede sonar tras un toque del usuario: este es el momento.
    if (audioRef.current) audioRef.current.play().catch(() => {});
  };

  const handleNoClick = () => setClicksNo((n) => Math.min(n + 1, 7));

  const emoji = TEMAS[config.tema]?.emoji || "❤️";

  return (
    <div className="contenedor">
      {config.musica && <audio ref={audioRef} src={config.musica} loop preload="auto" />}
      <div className={`camara ${girar ? "girar" : ""}`}>
        <div className="cuerpo-camara">
          <div className="visor-reflex"></div>
          <div className="lente">
            {!girar ? (
              <>
                <h1>{config.pregunta}</h1>
                <p>{config.mensaje}</p>
                <div className={`botones ${clicksNo >= 7 ? "centrado" : ""}`}>
                  <BotonSi onClick={handleSiClick} texto={config.si} />
                  {clicksNo < 7 && (
                    <BotonNo onClick={handleNoClick} clicksNo={clicksNo} texto={config.no} />
                  )}
                </div>
              </>
            ) : (
              <div className="mensaje-final">
                {config.foto && <img className="foto-final" src={config.foto} alt="" />}
                <h2>{config.final}</h2>
                <p>{config.firma}</p>
              </div>
            )}
          </div>

          <div className="boton-disparo" data-emoji={emoji}>
            <span>{config.iniciales}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartaMedieval;

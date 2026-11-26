import React, { useMemo, useState } from "react";
import "./Crear.css";
import { EJEMPLOS, TEMAS, crearLink } from "../config";

const CAMPOS = [
  ["pregunta", "Pregunta principal", "¿Pasarías la Navidad conmigo?"],
  ["mensaje", "Texto debajo de la pregunta", "Este año el mejor regalo eres tú."],
  ["si", "Botón Sí", "¡Sí, obvio!"],
  ["no", "Botón No", "No"],
  ["final", "Mensaje final (al decir Sí)", "ERES MI REGALO FAVORITO"],
  ["firma", "Firma", "Con todo mi amor"],
  ["iniciales", "Iniciales (botón naranja)", "T & Y"],
  ["foto", "Foto (link directo a imagen, opcional)", "https://i.postimg.cc/....jpg"],
  ["musica", "Música (link directo a .mp3, opcional)", "https://....mp3"],
];

// Panel privado para armar el link de cada cliente en ~5 minutos: abrir la web con ?crear
const Crear = () => {
  const [datos, setDatos] = useState({ ...EJEMPLOS.navidad });
  const [copiado, setCopiado] = useState(false);

  const [link, linkPrevia] = useMemo(() => {
    const limpio = Object.fromEntries(
      Object.entries(datos).filter(([, v]) => String(v).trim() !== "")
    );
    return [crearLink(limpio), crearLink({ ...limpio, pv: 1 })];
  }, [datos]);

  const cambiar = (campo) => (e) => {
    setCopiado(false);
    setDatos((d) => ({ ...d, [campo]: e.target.value }));
  };

  const cargarEjemplo = (e) => {
    setCopiado(false);
    setDatos({ ...EJEMPLOS[e.target.value] });
  };

  const copiar = async (texto, cual) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(cual);
    } catch {
      window.prompt("Copia el link:", texto);
    }
  };

  return (
    <div className="crear">
      <h1>Crear página personalizada</h1>
      <p className="ayuda">Rellena los datos del pedido, copia el link y envíaselo al cliente.</p>

      <label>
        Partir de un ejemplo
        <select defaultValue="navidad" onChange={cargarEjemplo}>
          {Object.keys(EJEMPLOS).map((k) => (
            <option key={k} value={k}>{TEMAS[k].emoji} {TEMAS[k].nombre}</option>
          ))}
        </select>
      </label>

      <label>
        Tema (colores y decoración)
        <select value={datos.tema} onChange={cambiar("tema")}>
          {Object.entries(TEMAS).map(([k, t]) => (
            <option key={k} value={k}>{t.emoji} {t.nombre}</option>
          ))}
        </select>
      </label>

      {CAMPOS.map(([campo, etiqueta, ejemplo]) => (
        <label key={campo}>
          {etiqueta}
          <input value={datos[campo] || ""} placeholder={ejemplo} onChange={cambiar(campo)} />
        </label>
      ))}

      <div className="resultado">
        <h2>1. Vista previa (con marca de agua)</h2>
        <p className="ayuda">Envíala antes de cobrar. No sirve como regalo.</p>
        <textarea readOnly value={linkPrevia} rows={3} />
        <div className="acciones">
          <button onClick={() => copiar(linkPrevia, "previa")}>
            {copiado === "previa" ? "¡Copiado!" : "Copiar vista previa"}
          </button>
          <a href={linkPrevia} target="_blank" rel="noreferrer">Abrir</a>
        </div>
      </div>

      <div className="resultado">
        <h2>2. Link final (solo tras el pago)</h2>
        <textarea readOnly value={link} rows={3} />
        <div className="acciones">
          <button onClick={() => copiar(link, "final")}>
            {copiado === "final" ? "¡Copiado!" : "Copiar link final"}
          </button>
          <a href={link} target="_blank" rel="noreferrer">Abrir</a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent("Ábrelo 💌 " + link)}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default Crear;

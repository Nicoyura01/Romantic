import React, { useMemo } from "react";

const SIMBOLOS = {
  sanvalentin: ["❤️", "💕", "💖"],
  navidad: ["❄️", "❅", "✨"],
  aniversario: ["💖", "✨", "🌹"],
  anionuevo: ["✨", "🎉", "⭐"],
};

// Lluvia suave de símbolos según el tema (nieve, corazones, chispas).
const Decoracion = ({ tema }) => {
  const piezas = useMemo(() => {
    const simbolos = SIMBOLOS[tema] || SIMBOLOS.sanvalentin;
    return Array.from({ length: 18 }, (_, i) => ({
      simbolo: simbolos[i % simbolos.length],
      left: Math.random() * 100,
      delay: Math.random() * 8,
      duracion: 7 + Math.random() * 6,
      size: 14 + Math.random() * 16,
    }));
  }, [tema]);

  return (
    <div className="decoracion" aria-hidden="true">
      {piezas.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duracion}s`,
            fontSize: `${p.size}px`,
          }}
        >
          {p.simbolo}
        </span>
      ))}
    </div>
  );
};

export default Decoracion;

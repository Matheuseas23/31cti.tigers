import { useState } from "react";

export const mola = { type: "spring", stiffness: 120, damping: 18 };

// Foto, ou um quadro vazio enquanto o arquivo não existe
export function Foto({ src, alt, vazio = "foto", className = "", ...resto }) {
  const [falhou, setFalhou] = useState(false);
  if (!src || falhou) {
    return (
      <div className={`grid place-items-center border-2 border-dashed border-white/50 bg-white/10 p-2 text-center text-sm text-white ${className}`}>
        {vazio}
      </div>
    );
  }
  return <img src={src} alt={alt} onError={() => setFalhou(true)} className={`object-cover ${className}`} {...resto} />;
}

export function Botao({ className = "", as = "button", ...resto }) {
  return (
    <button
      type={as}
      className={`min-h-12 rounded-full bg-white px-6 py-2 font-bold text-royal transition-[background-color,transform] hover:bg-[#dbe8fb] active:scale-95 ${className}`}
      {...resto}
    />
  );
}

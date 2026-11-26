import { useEffect, useState } from "react";

export default function NodoBadge() {
  const [nodo, setNodo] = useState(null);

  useEffect(() => {
    const cargar = () =>
      fetch("/nodo-info.jsp")
        .then((r) => r.json())
        .then(setNodo)
        .catch(() => setNodo(null));
    cargar();
    const t = setInterval(cargar, 5000);
    return () => clearInterval(t);
  }, []);

  if (!nodo) return null;
  return (
    <div style={{
      position: "fixed", bottom: 12, right: 12, zIndex: 9999,
      background: nodo.color, color: "#000", padding: "6px 12px",
      borderRadius: 8, font: "14px sans-serif", boxShadow: "0 2px 6px rgba(0,0,0,.3)"
    }}>
      {nodo.nombre} · sesión …{nodo.sesion.slice(-10)}
    </div>
  );
}
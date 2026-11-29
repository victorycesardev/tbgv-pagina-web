import { eventos as eventosCrudos } from "../data/eventos";

export interface EventoFormateado {
  titulo: string;
  lugar: string;
  expositor?: string;
  descripcion: string;
  imagen: string;
  fecha: string;
  hora: string;
}

const capitalizar = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function getEventosOrdenados(): EventoFormateado[] {
  const ahora = new Date();

  return eventosCrudos
    .map((e) => {
      const fechaObj = new Date(e.inicio);
      // Fin del día del evento: medianoche de ese mismo día
      const finDelDia = new Date(fechaObj);
      finDelDia.setHours(23, 59, 59, 999);
      return { ...e, fechaObj, finDelDia };
    })
    .filter((e) => e.finDelDia >= ahora)
    .sort((a, b) => a.fechaObj.getTime() - b.fechaObj.getTime())
    .map((e) => ({
      titulo: e.titulo,
      lugar: e.lugar,
      expositor: e.expositor,
      descripcion: e.descripcion,
      imagen: e.imagen,
      fecha: capitalizar(
        e.fechaObj.toLocaleDateString("es-DO", { weekday: "long", day: "numeric", month: "short" })
      ),
      hora: e.fechaObj.toLocaleTimeString("es-DO", { hour: "numeric", minute: "2-digit", hour12: true }),
    }));
}
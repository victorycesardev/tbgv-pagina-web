export interface Evento {
  titulo: string;
  inicio: string; // formato "AAAA-MM-DDTHH:MM" (hora de 24 horas)
  lugar: string;
  descripcion: string;
  imagen: string;
  expositor?: string;
}

export const eventos: Evento[] = [
  {
    titulo: "Encuentro Familiar",
    inicio: "2026-11-28T18:00",
    lugar: "Templo Biblico Pedro Brand",
    descripcion: "El ministerio de llamas comparte un momento familiar.",
    imagen: "/eventos/encuentro_familiar.jpg",
  },
  {
    titulo: "Compartir navideño",
    inicio: "2026-12-05T19:00",
    lugar: "Colegio Huerto Infantil",
    descripcion: "Celebrando unanimes el nacimiento de nuestro Señor Jesucristo.",
    imagen: "/eventos/compartir_navideño.jpg",
  },
  {
    titulo: "Pasadia Navideño",
    inicio: "2026-12-13T09:30",
    lugar: "Campamento APEN",
    descripcion: "Un dia para compartir y celebrar el nacimiento de nuestro salvador.",
    imagen: "/eventos/pasadia_navideño.jpeg"
  }
];
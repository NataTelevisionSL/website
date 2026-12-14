export type Work = {
  id: number;
  title: string;
  year: number | string;
  description?: string;
  vimeoId: string;
  category?: string;
  tag?: string;
  /** Services shown as filters above the works grid (see SERVICES). */
  services: Service[];
};

export const SERVICES = ["VFX", "Animation", "Music Video", "Graphic Design"] as const;
export type Service = (typeof SERVICES)[number];

export const WORKS: Work[] = [
  {
    id: 6,
    title: "OAKLEY - Artifacts from future",
    year: 2026,
    category: "VFX · Codea",
    tag: "#VFX",
    description: `Client: Codea. VFX.
        Producer:
        Noé Delaye,
        Art Director:
        Júlia Bosch,
        3D Generalist:
        Roger Piñol,
        Noé Delaye.
        `,
    vimeoId: "1231962341",
    services: ["VFX"],
  },
  {
    id: 7,
    title: "MORITZ - La Mercè 2026",
    year: 2026,
    category: "DESIGN · Grupo Agora",
    tag: "#Maquetación · #aylamadison",
    description: `Client: Grupo Agora. Maquetación de 100 carteles celebrando diferentes Mercès de Barcelona, con ilustraciones de Ayla Madison por toda la ciudad.
        Illustration:
        Ayla Madison,
        Maquetación:
        Roger Piñol,
        Júlia Bosch.
        `,
    vimeoId: "1233354546",
    services: ["Graphic Design"],
  },
  {
    id: 5,
    title: "TELECINCO - Gaudí 100 aniversario",
    year: 2026,
    category: "POST-PRODUCTION · TELECINCO",
    tag: "#VFX",
    description: `Client: Telecinco - MR Factory.
        Producer:
        Noé Delaye,
        Lead Compositor:
        Carlos Yau,
        Compositors:
        Noé Delaye,
        Dalva Gonçalves.
        `,
    vimeoId: "1201399177",
    services: ["VFX"],
  },
  {
    id: 3,
    title: "¿CUÁNTO QUEDARÁ?",
    year: 2026,
    category: "MUSIC VIDEO · FernandOrellana",
    tag: "#Collaboration w/David Alcázar",
    description: `Music Video. 
        Director:
        David Alcázar Carbó,
        Camera:
        Alejandro Ortubia,
        Editor:
        Aldo Mas,
        Graphic Designer:
        R. González,
        Actors:
        Erik Tallada,
        Laorden,
        Cubero Yisus.
        Special mention:
        Barcala Banys.
        `,
    vimeoId: "1192521945",
    services: ["Music Video"],
  },
  {
    id: 4,
    title: "TREX ANTHEM AD SPOT",
    year: 2026,
    category: "AD SPOT · TREX",
    tag: "#VFX",
    description: ``,
    vimeoId: "1197628714",
    services: ["VFX"],
  },
  {
    id: 2,
    title: "ESTA ES TU CASA",
    year: 2025,
    category: "MUSIC VIDEO · Camilo & Kapo",
    tag: "#VFX",
    description: `Client: PIJAMA STUDIO. Post-production / VFX of sixty shots for the new music video of Kapo & Camilo. 
        VFX team:
        Noé Delaye Suñer,
        Roger Piñol Cancer,
        Carlos Yau,
        Noa Bofill,
        Clara Beltran,
        Joaquín Cuervo,
        Joan Cortit,
        Adrià Draper,
        Eduardo García,
        Nacho Hoyos,
        Daniel Lores,
        David Lozano.
        `,
    vimeoId: "1117687982",
    services: ["VFX"],
  },

  {
    id: 1,
    title: "LA VITAMINA DE L'AMOR",
    year: 2025,
    category: "MUSIC VIDEO · MAMA DOUSHA",
    tag: "#VFX",
    description: `Client: MAMA DOUSHA. Post-production / VFX. 
        VFX Supervision:
        Ariadna Ollé,
        VFX Artist:
        Noé Delaye Suñer
        Roger Piñol Cancer,
        Carlos Yau.
        `,
    vimeoId: "1117687956",
    services: ["VFX"],
  },

  
  {
    id: 0,
    title: "MISSING PIECES",
    year: 2021,
    category: "3D ANIMATION · TV SERIES PITCH",
    tag: "#Animation",
    description: `3D Animation. 
        Direction:
        Roger Piñol,
        Artists:
        Lucía Bordona,
        Carla Magriñà,
        Joel Martínez,
        Bernat Mas,
        Joan Palacios,
        Roger Piñol,
        Ilona Escudero,
        Montserrat Larque,
        Kirsty Harris,
        Irene Fernández,
        Olaf Aguera,
        Pau Losada,
        Cristian Casas,
        Joan Pons,
        Marina Salas,
        Andrea Gutiérrez,
        Silvia Ros,
        Sergi Solanes.
        `,
    vimeoId: "1169915996",
    services: ["Animation"],
  },

];

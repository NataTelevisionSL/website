export type Member = {
  name: string;
  roles: string[];
  refs?: string;
  email?: string;
  instagram?: string;
  linkedin?: string;
  imdb?: string;
  reel?: string;
};

export const TEAM: Member[] = [
  {
    name: "Noé Delaye",
    roles: ["CEO"],
    email: "noe@natatelevision.com",
    instagram: "@noe.dly",
    linkedin: "https://www.linkedin.com/in/no%C3%A9-delaye-su%C3%B1er-043229231/",
    reel: "",
  },
  {
    name: "Júlia Bosch",
    roles: ["CREATIVE AND ART DIRECTOR"],
    refs: "Coca-Cola: Be Who You Are, League of Legends: Paranoia, Samsung Galaxy S25 Ultra, Pepsi - Where There’s A Ball There’s A Way",
    email: "julia@natatelevision.com",
    instagram: "@juliaboschart_",
    linkedin: "https://www.linkedin.com/in/j%C3%BAlia-bosch-hortal-17219b17b/",
    reel: "",
  },
  {
    name: "Roger Piñol",
    roles: ["CTO", "CG/3D SUPERVISOR"],
    refs: "Magic: The Gathering, League of Legends: Paranoia, Subway Surfers City, Google Android XR: CES 2026, Netflix Bird Box Barcelona, Society of the Snow.",
    email: "roger@natatelevision.com",
    instagram: "@rogerpinol_",
    linkedin: "https://www.linkedin.com/in/rogerpinol",
    imdb: "https://www.imdb.com/name/nm13080324/",
    reel: "",
  },
  {
    name: "Carlos Yau",
    roles: ["VFX SUPERVISOR", "HEAD OF VIRTUAL PROD"],
    refs: "Powerade FIFA World Cup, Oppo Reno 5 Commercial, Labyrinth - Kill For Your Love, Riders Republic _ win More Than Gold , Control Room",
    email: "carlos@natatelevision.com",
    instagram: "@cyau49",
    linkedin: "https://www.linkedin.com/in/carlosyau/",
    reel: "",
  },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  location: string | null;
  year: string | null;
  status: "Render conceitual" | "Em obra" | "Concluído";
  cover: string;
  images: string[];
};

// Per-project metadata (location, área, ano) was explicitly deprioritized by
// the studio for v1 — fields are left null rather than guessed. Populate
// them once the studio has time to send the details.
export const projects: Project[] = [
  {
    slug: "mamede",
    name: "CASA RMA",
    category: "Residencial",
    location: null,
    year: null,
    status: "Render conceitual",
    cover: "/projects/mamede/mamede-01.webp",
    images: [
      "/projects/mamede/mamede-01.webp",
      "/projects/mamede/mamede-02.webp",
      "/projects/mamede/mamede-03.webp",
      "/projects/mamede/mamede-04.webp",
    ],
  },
  {
    slug: "eduardo",
    name: "CASA MEM",
    category: "Residencial",
    location: null,
    year: null,
    status: "Render conceitual",
    cover: "/projects/eduardo/eduardo-02.webp",
    images: [
      "/projects/eduardo/eduardo-02.webp",
      "/projects/eduardo/eduardo-01.webp",
      "/projects/eduardo/eduardo-03.webp",
      "/projects/eduardo/eduardo-04.webp",
      "/projects/eduardo/eduardo-05.webp",
      "/projects/eduardo/eduardo-06.webp",
      "/projects/eduardo/eduardo-07.webp",
      "/projects/eduardo/eduardo-08.webp",
    ],
  },
  {
    slug: "cabral",
    name: "CASA LCK",
    category: "Residencial",
    location: null,
    year: null,
    status: "Render conceitual",
    cover: "/projects/cabral/cabral-01.webp",
    images: [
      "/projects/cabral/cabral-01.webp",
      "/projects/cabral/cabral-02.webp",
      "/projects/cabral/cabral-03.webp",
      "/projects/cabral/cabral-04.webp",
      "/projects/cabral/cabral-05.webp",
      "/projects/cabral/cabral-06.webp",
      "/projects/cabral/cabral-07.webp",
      "/projects/cabral/cabral-08.webp",
    ],
  },
];

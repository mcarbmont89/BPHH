/**
 * Clientes y vídeos de la home — edita SOLO este archivo.
 *
 * Cómo añadir un cliente (3 pasos):
 *   1. Copia una línea de CLIENTES y cambia el nombre.
 *   2. Si tienes logo, guárdalo en public/clientes/ y pon logo: "/clientes/mi-logo.png".
 *      Súbelo como archivo de imagen (PNG con fondo transparente o SVG), recortado
 *      sin márgenes. Pon ancho y alto para que pese lo mismo que el resto:
 *      alto ≈ raíz(2300 / proporción) y ancho = proporción × alto.
 *      Sin logo se muestra el nombre en texto, que también queda bien.
 *   3. Borra esEjemplo: true. Guarda y listo.
 *
 * Cómo añadir un vídeo (3 pasos):
 *   1. Copia un bloque de VIDEOS y cambia título y descripción.
 *   2. Pega la URL: YouTube, Vimeo o un .mp4 (en public/videos/ → "/videos/mi-video.mp4").
 *   3. Borra esEjemplo: true. Guarda y listo.
 *
 * Los elementos con esEjemplo: true se muestran con una etiqueta "Ejemplo"
 * para que veas cómo quedará la sección. Sustitúyelos por datos reales
 * antes de publicar; no dejes clientes ni vídeos de ejemplo en producción.
 */

export type Cliente = {
  nombre: string;
  /** Ruta del logo dentro de public/, p. ej. "/clientes/acme.png". Opcional. */
  logo?: string;
  /**
   * Tamaño en píxeles con el que se muestra el logo. Se calcula para que todos
   * los logos pesen lo mismo a la vista (ancho × alto ≈ 2.300 px²), como en
   * cadencia.es. Si no lo pones, el logo se muestra a 26 px de alto.
   */
  ancho?: number;
  alto?: number;
  /** Sector o dato breve, p. ej. "Fintech · Madrid". Opcional. */
  sector?: string;
  /** true = tarjeta de ejemplo, no es un cliente real. */
  esEjemplo?: boolean;
};

export type Video = {
  titulo: string;
  descripcion?: string;
  /** URL de YouTube/Vimeo o ruta .mp4 en public/. Vacío = tarjeta de ejemplo. */
  url?: string;
  /** Miniatura opcional en public/, p. ej. "/videos/portada.jpg". */
  miniatura?: string;
  /** Versión en inglés (opcional): se muestra cuando la web está en EN. */
  tituloEn?: string;
  descripcionEn?: string;
  urlEn?: string;
  miniaturaEn?: string;
  esEjemplo?: boolean;
};

export const CLIENTES: Cliente[] = [
  { nombre: "Clínicas Ávila", logo: "/clientes/clinicas-avila.png", ancho: 68, alto: 34 },
  { nombre: "Holcim", logo: "/clientes/holcim.svg", ancho: 99, alto: 23 },
  { nombre: "Discesur", logo: "/clientes/discesur.svg", ancho: 140, alto: 18 },
  { nombre: "Chipfy", logo: "/clientes/chipfy.png", ancho: 101, alto: 23 },
  { nombre: "Macco Robotics", logo: "/clientes/macco-robotics.png", ancho: 168, alto: 18 },
  { nombre: "Asian House", logo: "/clientes/asian-house.png", ancho: 148, alto: 18 },
  { nombre: "Magna General Contractors", logo: "/clientes/magna-general-contractors.png", ancho: 119, alto: 19 },
  { nombre: "IberianHub", logo: "/clientes/iberianhub.svg", ancho: 79, alto: 29 },
  { nombre: "Sensia", logo: "/clientes/sensia.png", ancho: 117, alto: 20 },
  { nombre: "Ibersys", logo: "/clientes/ibersys.png", ancho: 81, alto: 28 },
  { nombre: "Fagor", logo: "/clientes/fagor.png", ancho: 86, alto: 27 },
  { nombre: "6TL - Digi Process", logo: "/clientes/6tl-digi-process.png", ancho: 151, alto: 18 },
  { nombre: "Clínica San Rafael", logo: "/clientes/clinica-san-rafael.svg", ancho: 101, alto: 23 },
  { nombre: "Envira", logo: "/clientes/envira.png", ancho: 106, alto: 22 },
  { nombre: "Eigo", logo: "/clientes/eigo.png", ancho: 92, alto: 25 },
  { nombre: "Docplanner", logo: "/clientes/docplanner.svg", ancho: 121, alto: 19 },
  { nombre: "Cuerva", logo: "/clientes/cuerva.svg", ancho: 82, alto: 28 },
  { nombre: "Hardis", logo: "/clientes/hardis.png", ancho: 82, alto: 28 },
  { nombre: "Allianz", logo: "/clientes/allianz.png", ancho: 96, alto: 24 },
  { nombre: "IFMA España", logo: "/clientes/ifma-espana.png", ancho: 102, alto: 23 },
  { nombre: "Innova IRV", logo: "/clientes/innova-irv.svg", ancho: 94, alto: 24 },
  { nombre: "Jungle", logo: "/clientes/jungle.svg", ancho: 107, alto: 22 },
  { nombre: "1907 Hoteles Group", logo: "/clientes/1907-hoteles-group.png", ancho: 21, alto: 46 },
  { nombre: "Uniteco", logo: "/clientes/uniteco.png", ancho: 145, alto: 18 },
  { nombre: "Nanusens", logo: "/clientes/nanusens.png", ancho: 89, alto: 26 },
  { nombre: "GSE", logo: "/clientes/gse.png", ancho: 70, alto: 33 },
  { nombre: "Synthara", logo: "/clientes/synthara.png", ancho: 95, alto: 24 },
  { nombre: "CSP Spain", logo: "/clientes/csp-spain.png", ancho: 86, alto: 27 },
  { nombre: "Kronos", logo: "/clientes/kronos.png", ancho: 104, alto: 22 },
  { nombre: "Nexthink", logo: "/clientes/nexthink.png", ancho: 95, alto: 24 },
];

export const VIDEOS: Video[] = [
  {
    titulo: "De briefing a 5 candidatos en 5 días",
    descripcion: "Así combinamos agentes de IA y entrevistas personales para encontrar el talento que necesitas.",
    url: "/videos/botic-metodologia-ia.mp4",
    miniatura: "/videos/botic-metodologia-ia.jpg",
    tituloEn: "Hire 5 qualified candidates in 5 days",
    descripcionEn: "How we combine AI agents and personal interviews to find the talent you need.",
    urlEn: "/videos/botic-methodology-ai-en.mp4",
    miniaturaEn: "/videos/botic-methodology-ai-en.jpg",
  },
];

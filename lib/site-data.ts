export type AccentTheme = "multi" | "yellow" | "pink" | "red"

export type HeroFeature = {
  icon: "sparkles" | "zap" | "palette"
  label: string
}

export type SiteService = {
  id: string
  icon: "Zap" | "Type" | "Circle" | "Monitor" | "Activity" | "Square"
  title: string
  description: string
  materials: string[]
}

export type PortfolioCategory = {
  id: string
  label: string
}

export type PortfolioItem = {
  id: string
  name: string
  category: string
  type: string
  image: string
  description: string
}

export type PricingPlan = {
  id: string
  name: string
  price: number
  currency: string
  popular: boolean
  description: string
  features: string[]
}

export type Testimonial = {
  id: string
  quote: string
  author: string
  type: string
  rating: number
}

export type Stat = {
  value: number
  suffix: string
  label: string
}

export type SiteData = {
  brand: {
    name: string
    tagline: string
    description: string
    logo: string
    phone: string
    whatsapp: string
    whatsappMessage: string
    email: string
    address: string
    city: string
    instagram: string
    facebook: string
    hours: Record<string, string>
    mapEmbed: string
  }
  hero: {
    badge: string
    kicker: string
    title: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    socialProof: string
    features: HeroFeature[]
  }
  stats: Stat[]
  services: SiteService[]
  categories: PortfolioCategory[]
  portfolio: PortfolioItem[]
  pricing: PricingPlan[]
  testimonials: Testimonial[]
  sections: {
    services: { eyebrow: string; title: string; description: string }
    portfolio: { eyebrow: string; title: string; description: string }
    process: { eyebrow: string; title: string; description: string }
    whyUs: {
      eyebrow: string
      title: string
      intro: string
      quote: string
      quoteAuthor: string
      quoteRole: string
      advantages: { title: string; description: string }[]
    }
    testimonials: { eyebrow: string; title: string }
    pricing: { eyebrow: string; title: string; description: string }
    contact: { eyebrow: string; title: string; description: string }
  }
  effects: {
    enabled: boolean
    spotlight: boolean
    accent: AccentTheme
  }
}

export const defaultSiteData: SiteData = {
  brand: {
    name: "ADSAYA",
    tagline: "Anuncios Luminosos",
    description:
      "Diseñamos, fabricamos e instalamos letras 3D, cajas de luz, neón LED y señalización corporativa en Reynosa, Tamaulipas.",
    logo: "/adsaya-logo.png",
    phone: "+52 899 420 0621",
    whatsapp: "528994200621",
    whatsappMessage: "Hola ADSAYA, me interesa cotizar un anuncio luminoso.",
    email: "contacto@adsaya.mx",
    address: "Reynosa, Tamaulipas, México",
    city: "Reynosa, Tamaulipas",
    instagram: "",
    facebook: "",
    hours: {
      "Lun - Vie": "9:00 - 19:00",
      "Sábado": "10:00 - 14:00",
      "Domingo": "Cerrado",
    },
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114604.00557856866!2d-98.37883095!3d26.0508406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8664518f26fdfffd%3A0x7155de79a2ce7fc0!2sReynosa%2C%20Tamaulipas%2C%20Mexico!5e0!3m2!1sen!2sus!4v1649900000000!5m2!1sen!2sus",
  },
  hero: {
    badge: "Reynosa, Tamaulipas · Diseño e instalación",
    kicker: "ADSAYA",
    title: "Anuncios que hacen brillar tu negocio",
    subtitle:
      "Letras 3D, cajas de luz y neón LED fabricados a la medida. Diseño, producción e instalación profesional para que tu marca se vea impecable de día y de noche.",
    primaryCta: "Cotizar por WhatsApp",
    secondaryCta: "Ver proyectos",
    socialProof: "+500 proyectos instalados en Reynosa",
    features: [
      { icon: "sparkles", label: "Uso exterior 24/7" },
      { icon: "zap", label: "LED de bajo consumo" },
      { icon: "palette", label: "Diseño personalizado" },
    ],
  },
  stats: [
    { value: 500, suffix: "+", label: "Proyectos instalados" },
    { value: 10, suffix: "+", label: "Años de experiencia" },
    { value: 48, suffix: "h", label: "Tiempo de respuesta" },
    { value: 100, suffix: "%", label: "Proyectos garantizados" },
  ],
  services: [
    {
      id: "1",
      icon: "Zap",
      title: "Letras 3D luminosas",
      description:
        "Máxima visibilidad de día y de noche. Ideales para fachadas de negocios que quieren destacar en avenidas y plazas comerciales.",
      materials: ["Acrílico", "Aluminio", "LED"],
    },
    {
      id: "2",
      icon: "Type",
      title: "Letras corpóreas sin luz",
      description:
        "Elegancia tridimensional sin iluminación. Perfectas para interiores sofisticados y fachadas con iluminación ambiental.",
      materials: ["PVC", "Aluminio", "Acero inoxidable"],
    },
    {
      id: "3",
      icon: "Circle",
      title: "Efecto halo retroiluminado",
      description:
        "La luz se proyecta hacia la pared creando un halo elegante. Un acabado premium para oficinas, clínicas y restaurantes.",
      materials: ["Aluminio", "LED", "Acrílico"],
    },
    {
      id: "4",
      icon: "Monitor",
      title: "Iluminación frontal y lateral",
      description:
        "Combina volumen y legibilidad a distancia. El brillo sale por el frente o los cantos para un efecto moderno y limpio.",
      materials: ["Acrílico", "LED", "Vinil"],
    },
    {
      id: "5",
      icon: "Activity",
      title: "Neón LED decorativo",
      description:
        "Líneas de luz flexible para crear ambientes únicos. Perfecto para bares, gimnasios, estudios y espacios para fotografías.",
      materials: ["Silicona LED", "Driver"],
    },
    {
      id: "6",
      icon: "Square",
      title: "Cajas de luz y señalización",
      description:
        "Logotipos e información en lightbox profesional. Imagen corporativa consistente para interiores y exteriores.",
      materials: ["Aluminio", "Policarbonato", "LED"],
    },
  ],
  categories: [
    { id: "todos", label: "Todos" },
    { id: "letras-3d", label: "Letras 3D" },
    { id: "cajas-luz", label: "Cajas de luz" },
    { id: "neon-led", label: "Neón LED" },
    { id: "senalizacion", label: "Señalización" },
  ],
  portfolio: [
    {
      id: "1",
      name: "Letras 3D luminosas",
      category: "letras-3d",
      type: "Letras 3D",
      image: "/proyectos/proyecto-01.webp",
      description: "Diseño y fabricación de letras volumétricas iluminadas para fachada comercial.",
    },
    {
      id: "2",
      name: "Fachada comercial",
      category: "letras-3d",
      type: "Proyecto exterior",
      image: "/proyectos/proyecto-02.webp",
      description: "Anuncio luminoso instalado en Reynosa con acabados resistentes a la intemperie.",
    },
    {
      id: "3",
      name: "Anuncio luminoso",
      category: "cajas-luz",
      type: "Caja de luz",
      image: "/proyectos/proyecto-03.webp",
      description: "Caja de luz con imagen corporativa para máxima visibilidad nocturna.",
    },
    {
      id: "4",
      name: "Proyecto exterior",
      category: "senalizacion",
      type: "Señalización",
      image: "/proyectos/proyecto-04.webp",
      description: "Solución de señalización y presencia de marca para negocio local.",
    },
    {
      id: "5",
      name: "Anuncio en acrílico",
      category: "cajas-luz",
      type: "Acrílico + LED",
      image: "/proyectos/proyecto-05.webp",
      description: "Acabado limpio, iluminación uniforme y estructura preparada para exterior.",
    },
    {
      id: "6",
      name: "Instalación terminada",
      category: "senalizacion",
      type: "Montaje",
      image: "/proyectos/proyecto-06.webp",
      description: "Registro de instalación y acabados finales de un proyecto ADSAYA.",
    },
    {
      id: "7",
      name: "Montaje en altura",
      category: "senalizacion",
      type: "Instalación",
      image: "/proyectos/proyecto-07.webp",
      description: "Trabajo de instalación realizado por el equipo de ADSAYA.",
    },
    {
      id: "8",
      name: "Letras 3D y acrílico",
      category: "letras-3d",
      type: "Letras 3D",
      image: "/proyectos/proyecto-08.webp",
      description: "Volumen, color e iluminación LED combinados para destacar la marca.",
    },
    {
      id: "9",
      name: "Fachada luminosa",
      category: "letras-3d",
      type: "Letras 3D",
      image: "/proyectos/proyecto-09.webp",
      description: "Anuncio principal de fachada con iluminación de alto impacto.",
    },
    {
      id: "10",
      name: "Anuncios luminosos",
      category: "cajas-luz",
      type: "Caja de luz",
      image: "/proyectos/proyecto-10.webp",
      description: "Proyecto de imagen exterior con luz uniforme y bajo consumo.",
    },
    {
      id: "11",
      name: "Proyecto nocturno",
      category: "neon-led",
      type: "Neón LED",
      image: "/proyectos/proyecto-11.webp",
      description: "Iluminación decorativa pensada para resaltar de noche.",
    },
    {
      id: "12",
      name: "Neón y acrílico",
      category: "neon-led",
      type: "Neón LED",
      image: "/proyectos/proyecto-12.webp",
      description: "Combinación de neón LED y acrílico para un acabado moderno.",
    },
  ],
  pricing: [
    {
      id: "1",
      name: "BÁSICO",
      price: 3500,
      currency: "MXN",
      popular: false,
      description: "Letras corpóreas sin iluminación",
      features: [
        "Letras en PVC o aluminio sin luz",
        "Hasta 1 metro lineal",
        "2 colores incluidos",
        "Instalación incluida",
        "Entrega de 5 a 7 días hábiles",
      ],
    },
    {
      id: "2",
      name: "PROFESIONAL",
      price: 8500,
      currency: "MXN",
      popular: true,
      description: "Letras 3D luminosas LED",
      features: [
        "Letras 3D luminosas con LED",
        "Hasta 2 metros lineales",
        "Acrílico + aluminio premium",
        "Instalación incluida",
        "Garantía de 1 año",
        "LED de alta eficiencia",
      ],
    },
    {
      id: "3",
      name: "PREMIUM",
      price: 15000,
      currency: "MXN",
      popular: false,
      description: "Acero inoxidable + halo LED",
      features: [
        "Acero inoxidable premium",
        "Sin límite de tamaño",
        "Efecto halo retroiluminado",
        "Instalación incluida",
        "Garantía de 2 años",
        "Mantenimiento incluido",
        "Diseño 3D previo",
      ],
    },
  ],
  testimonials: [
    {
      id: "1",
      quote:
        "El letrero transformó nuestra fachada. Ahora todos nos ubican de noche y las visitas aumentaron notablemente.",
      author: "Cafetería La Esquina",
      type: "Letras 3D luminosas",
      rating: 5,
    },
    {
      id: "2",
      quote:
        "Profesionales en todo: diseño, instalación y calidad. Superaron nuestras expectativas con creces.",
      author: "Gimnasio Titan",
      type: "Caja de luz",
      rating: 5,
    },
    {
      id: "3",
      quote:
        "La atención fue personalizada y el resultado es exactamente lo que queríamos para nuestra clínica. Muy recomendados.",
      author: "Clínica Estética Lumiere",
      type: "Efecto halo",
      rating: 5,
    },
    {
      id: "4",
      quote:
        "Desde que instalamos el nuevo letrero con ADSAYA, nuestra fachada se volvió un punto de referencia en Reynosa.",
      author: "Restaurante El Parrillón",
      type: "Neón LED",
      rating: 5,
    },
  ],
  sections: {
    services: {
      eyebrow: "Nuestros servicios",
      title: "Tipos de anuncios que fabricamos",
      description:
        "Cada proyecto es único. Creamos soluciones personalizadas para que tu negocio destaque de día y de noche.",
    },
    portfolio: {
      eyebrow: "Portafolio",
      title: "Proyectos reales, hechos a la medida",
      description:
        "Una muestra de los anuncios que hemos diseñado, fabricado e instalado en Reynosa y la región.",
    },
    process: {
      eyebrow: "Nuestro proceso",
      title: "Cómo trabajamos",
      description:
        "De la idea a la instalación, paso a paso y con total transparencia.",
    },
    whyUs: {
      eyebrow: "Por qué elegirnos",
      title: "¿Por qué elegir ADSAYA?",
      intro:
        "Más de 10 años de experiencia nos respaldan. Nos enfocamos en durabilidad, visibilidad y personalización total para tu negocio.",
      quote:
        "Desde que instalamos el nuevo letrero con ADSAYA, nuestra fachada se volvió un punto de referencia en Reynosa. Las visitas aumentaron notablemente.",
      quoteAuthor: "Cafetería La Esquina",
      quoteRole: "Reynosa, Tamaulipas",
      advantages: [
        {
          title: "Alta durabilidad",
          description: "Materiales profesionales para exteriores: sol, lluvia y polvo.",
        },
        {
          title: "Bajo consumo eléctrico",
          description: "Tecnología LED certificada que reduce los costos de operación.",
        },
        {
          title: "Instalación profesional",
          description: "Equipo especializado con medidas de seguridad garantizadas.",
        },
        {
          title: "Diseño personalizado",
          description: "Cada proyecto se adapta 100% a tu identidad de marca.",
        },
        {
          title: "Visibilidad 24/7",
          description: "Tus clientes te encuentran de día y de noche, aumentando ventas.",
        },
        {
          title: "Soporte incluido",
          description: "Bajo mantenimiento y atención posterior sin costo adicional.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonios",
      title: "Lo que dicen nuestros clientes",
    },
    pricing: {
      eyebrow: "Precios",
      title: "Nuestros paquetes",
      description:
        "Cotización personalizada y gratuita para tu proyecto. Los precios son orientativos.",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Cotiza tu anuncio luminoso",
      description: "Respuesta en menos de 48 horas. Sin compromiso.",
    },
  },
  effects: {
    enabled: true,
    spotlight: true,
    accent: "multi",
  },
}

export const defaultAdminPassword = "adsaya2026"

export const accentThemeClass: Record<AccentTheme, string> = {
  multi: "theme-multi",
  yellow: "theme-yellow",
  pink: "theme-pink",
  red: "theme-red",
}

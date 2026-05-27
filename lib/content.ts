// ─────────────────────────────────────────────────────────────────────────────
// ARCHIVO CENTRAL DE CONTENIDO — GiGi Energy Drink
// Para agregar un idioma: añade una clave nueva al objeto `translations`.
// El selector de idioma en el header leerá automáticamente los idiomas aquí.
// ─────────────────────────────────────────────────────────────────────────────

export type Language = "en" | "es"

export const translations = {
  // ── ENGLISH ────────────────────────────────────────────────────────────────
  en: {
    metadata: {
      title: "GiGi Energy Drink | Dream Big, Drink GiGi",
      description:
        "Zero sugar, 75mg caffeine, 100% natural flavors. The energy drink for dreamers and doers.",
      keywords: ["energy drink", "zero sugar", "natural energy", "GiGi", "caffeine"],
    },

    nav: {
      links: [
        { label: "Home",         href: "#hero" },
        { label: "Flavours",     href: "#flavours" },
        { label: "Creators",     href: "#creators" },
        { label: "Distributors", href: "#distributors" },
        { label: "Careers",      href: "#careers" },
      ],
      cta: "Get 25% Off",
    },

    hero: {
      badge:        "BETTER-FOR-YOU ENERGY DRINK",
      headingLine1: "FUEL YOUR",
      headingLine2: "AMBITION",
      tagline:      "Zero sugar. Natural flavors. Clean energy that hits different.",
      ctaPrimary:   "Sign Up & Save 25%",
      ctaSecondary: "Explore Flavours",
      benefits: ["Zero Sugar", "75mg Caffeine", "Natural Flavours", "Vitamin B Rich"],
    },

    flavorCarousel: {
      sectionLabel: "OUR FLAVOURS",
      headingPart1: "CHOOSE YOUR",
      headingPart2: "FUEL",
      badges:       ["Zero Sugar", "Metabolism Boost", "Natural Flavours", "Vitamin Rich"],
      addToCart:    "Add to Cart",
      droppingSoon: "Dropping soon...",
      flavors: [
        {
          id: 1,
          name:        "Lemon Lime",
          tagline:     "Citrus Shock",
          description: "A zesty explosion of natural lemon and lime that wakes you up instantly.",
          image:       "/images/drink2.png",
          bgColor:     "from-[#84cc16]/20 via-[#84cc16]/10 to-transparent",
          accentColor: "#84cc16",
        },
        {
          id: 2,
          name:        "Pineapple Coconut",
          tagline:     "Tropical Rush",
          description: "Island vibes with every sip. Transport yourself to paradise.",
          image:       "/images/drink1.png",
          bgColor:     "from-[#f59e0b]/20 via-[#f59e0b]/10 to-transparent",
          accentColor: "#f59e0b",
        },
        {
          id: 3,
          name:        "Mystery",
          tagline:     "Coming Soon",
          description: "Something epic is brewing... Stay tuned.",
          image:       "/mystery-energy-drink-can-silhouette.jpg",
          bgColor:     "from-[#AFFF00]/20 via-[#AFFF00]/5 to-transparent",
          accentColor: "#AFFF00",
          mystery:     true,
        },
      ],
    },

    bentoGrid: {
      sectionLabel: "What's Inside",
      heading:      "Formula & Benefits",
      features: [
        { title: "75mg", subtitle: "Natural Caffeine",  description: "Clean energy without the crash",        accent: "#AFFF00" },
        { title: "Zero", subtitle: "Sugar Added",        description: "All the taste, none of the guilt",      accent: "#FF6B35" },
        { title: "100%", subtitle: "Mental Clarity",     description: "Enhanced focus & concentration",        accent: "#00D4FF" },
        { title: "B12",  subtitle: "Vitamin Complex",    description: "Essential nutrients for energy",        accent: "#AFFF00" },
      ],
    },

    activations: {
      sectionLabel: "ACTIVATIONS",
      headingPart1: "EXPERIENCE",
      headingPart2: "GIGI",
      subtitle:     "From tasting events to corporate partnerships, bring GiGi into your world.",
      cards: [
        { title: "Free Tasting Events",  description: "Experience GiGi at exclusive tasting events near you.", cta: "Find Events" },
        { title: "Gyms & Studios",       description: "Partner with us to fuel your fitness community.",       cta: "Partner With Us" },
        { title: "Corporate Offices",    description: "Power up your workplace. Bulk orders available.",       cta: "Get Quote" },
        { title: "Event Organizers",     description: "Sponsor your next event with GiGi energy.",            cta: "Sponsor Event" },
      ],
    },

    social: {
      sectionLabel:  "FOLLOW THE ENERGY",
      headingPart1:  "@GIGIENERGY",
      headingPart2:  ".IN",
      instagramUrl:  "https://instagram.com/gigienergy.in",
      followCta:     "Follow @gigienergy.in",
      postAltPrefix: "Instagram post",
    },

    footer: {
      headingPart1:     "READY TO",
      headingPart2:     "LEVEL UP?",
      emailPlaceholder: "your@email.com",
      submitIdle:       "Get 25% Off",
      submitLoading:    "Joining...",
      disclaimer:       "Join 50k+ dreamers. No spam, just energy.",
      brandDescription:
        "GiGi Energy is a better-for-you energy drink crafted with natural flavors, zero sugar, and a clean energy formula. Fuel your ambition without the crash.",
      links: [
        { title: "Products",    links: ["Lemon Lime", "Pineapple Coconut", "Mystery", "Bundles"] },
        { title: "Quick Links", links: ["Home", "Flavours", "Creators", "Distributors"] },
        { title: "Company",     links: ["About", "Careers", "Press", "Contact"] },
        { title: "Legal",       links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
      ],
      copyright: "© 2026 GiGi Energy. All rights reserved.",
      madeWith:  "made with energy",
    },
  },

  // ── ESPAÑOL ────────────────────────────────────────────────────────────────
  es: {
    metadata: {
      title: "GiGi Energy Drink | Sueña en Grande, Bebe GiGi",
      description:
        "Cero azúcar, 75 mg de cafeína, 100% sabores naturales. La bebida energética para soñadores y hacedores.",
      keywords: ["bebida energética", "sin azúcar", "energía natural", "GiGi", "cafeína"],
    },

    nav: {
      links: [
        { label: "Inicio",         href: "#hero" },
        { label: "Sabores",        href: "#flavours" },
        { label: "Creadores",      href: "#creators" },
        { label: "Distribuidores", href: "#distributors" },
        { label: "Carreras",       href: "#careers" },
      ],
      cta: "Obtén 25% de Descuento",
    },

    hero: {
      badge:        "BEBIDA ENERGÉTICA MEJOR PARA TI",
      headingLine1: "IMPULSA TU",
      headingLine2: "AMBICIÓN",
      tagline:      "Cero azúcar. Sabores naturales. Energía limpia que marca la diferencia.",
      ctaPrimary:   "Regístrate y Ahorra 25%",
      ctaSecondary: "Explorar Sabores",
      benefits: ["Cero Azúcar", "75 mg Cafeína", "Sabores Naturales", "Rico en Vitamina B"],
    },

    flavorCarousel: {
      sectionLabel: "NUESTROS SABORES",
      headingPart1: "ELIGE TU",
      headingPart2: "COMBUSTIBLE",
      badges:       ["Cero Azúcar", "Impulso Metabólico", "Sabores Naturales", "Rico en Vitaminas"],
      addToCart:    "Añadir al Carrito",
      droppingSoon: "Llegando pronto...",
      flavors: [
        {
          id: 1,
          name:        "Lima Limón",
          tagline:     "Shock Cítrico",
          description: "Una explosión de limón y lima naturales que te despierta al instante.",
          image:       "/images/drink2.png",
          bgColor:     "from-[#84cc16]/20 via-[#84cc16]/10 to-transparent",
          accentColor: "#84cc16",
        },
        {
          id: 2,
          name:        "Piña Coco",
          tagline:     "Rush Tropical",
          description: "Vibras isleñas en cada sorbo. Transpórtate al paraíso.",
          image:       "/images/drink1.png",
          bgColor:     "from-[#f59e0b]/20 via-[#f59e0b]/10 to-transparent",
          accentColor: "#f59e0b",
        },
        {
          id: 3,
          name:        "Misterio",
          tagline:     "Próximamente",
          description: "Algo épico se está preparando... Estad atentos.",
          image:       "/mystery-energy-drink-can-silhouette.jpg",
          bgColor:     "from-[#AFFF00]/20 via-[#AFFF00]/5 to-transparent",
          accentColor: "#AFFF00",
          mystery:     true,
        },
      ],
    },

    bentoGrid: {
      sectionLabel: "Qué hay dentro",
      heading:      "Fórmula & Beneficios",
      features: [
        { title: "75mg",  subtitle: "Cafeína Natural",     description: "Energía limpia sin el bajón",              accent: "#AFFF00" },
        { title: "Cero",  subtitle: "Azúcar Añadida",      description: "Todo el sabor, sin la culpa",              accent: "#FF6B35" },
        { title: "100%",  subtitle: "Claridad Mental",     description: "Mayor enfoque y concentración",            accent: "#00D4FF" },
        { title: "B12",   subtitle: "Complejo Vitamínico", description: "Nutrientes esenciales para la energía",    accent: "#AFFF00" },
      ],
    },

    activations: {
      sectionLabel: "ACTIVACIONES",
      headingPart1: "VIVE",
      headingPart2: "GIGI",
      subtitle:     "Desde eventos de degustación hasta alianzas corporativas, lleva GiGi a tu mundo.",
      cards: [
        { title: "Degustaciones Gratuitas",  description: "Experimenta GiGi en eventos exclusivos cerca de ti.",             cta: "Ver Eventos" },
        { title: "Gimnasios & Estudios",     description: "Asóciate con nosotros para potenciar tu comunidad fitness.",     cta: "Aliarse con Nosotros" },
        { title: "Oficinas Corporativas",    description: "Potencia tu lugar de trabajo. Pedidos al por mayor disponibles.", cta: "Solicitar Cotización" },
        { title: "Organizadores de Eventos", description: "Patrocina tu próximo evento con la energía GiGi.",               cta: "Patrocinar Evento" },
      ],
    },

    social: {
      sectionLabel:  "SIGUE LA ENERGÍA",
      headingPart1:  "@GIGIENERGY",
      headingPart2:  ".IN",
      instagramUrl:  "https://instagram.com/gigienergy.in",
      followCta:     "Seguir @gigienergy.in",
      postAltPrefix: "Publicación de Instagram",
    },

    footer: {
      headingPart1:     "¿LISTO PARA",
      headingPart2:     "SUBIR DE NIVEL?",
      emailPlaceholder: "tu@email.com",
      submitIdle:       "Obtén 25% de Descuento",
      submitLoading:    "Uniéndote...",
      disclaimer:       "Únete a más de 50 mil soñadores. Sin spam, solo energía.",
      brandDescription:
        "GiGi Energy es una bebida energética mejor para ti, elaborada con sabores naturales, cero azúcar y una fórmula de energía limpia. Impulsa tu ambición sin el bajón.",
      links: [
        { title: "Productos",       links: ["Lima Limón", "Piña Coco", "Misterio", "Paquetes"] },
        { title: "Accesos Rápidos", links: ["Inicio", "Sabores", "Creadores", "Distribuidores"] },
        { title: "Empresa",         links: ["Nosotros", "Carreras", "Prensa", "Contacto"] },
        { title: "Legal",           links: ["Política de Privacidad", "Términos de Servicio", "Política de Cookies"] },
      ],
      copyright: "© 2026 GiGi Energy. Todos los derechos reservados.",
      madeWith:  "hecho con energía",
    },
  },
} satisfies Record<Language, typeof translations["en"]>

// Tipo de todo el contenido de un idioma
export type SiteContent = typeof translations["en"]

import { Service, GalleryItem, Testimonial, FAQItem, Stat } from "./types";

export const BRAND_NAME = "Pretty House Nails";
export const BRAND_WHATSAPP = "981000741";
export const BRAND_PHONE_DISPLAY = "981 000 741";
export const BRAND_INSTAGRAM = "@nailsprettyhouse";
export const BRAND_INSTAGRAM_URL = "https://www.instagram.com/nailsprettyhouse/";
export const BRAND_BEACONS_URL = "https://beacons.ai/nailsprettyhouse";
export const BRAND_ADDRESS = "Urbanización, Piura 20000, Perú";
export const BRAND_PLUS_CODE = "R87W+HJ Piura";
export const BRAND_LOCATION_URL = "https://www.google.com/maps/search/?api=1&query=R87W+HJ+Piura";

// Preset WhatsApp Message
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hola Pretty House Nails 💗, quisiera reservar una cita. ¿Podrían ayudarme con disponibilidad?"
);

export const WHATSAPP_LINK = `https://wa.me/51${BRAND_WHATSAPP}?text=${WHATSAPP_MESSAGE}`;

export const STATS: Stat[] = [
  {
    value: "7",
    label: "AÑOS",
    detail: "De experiencia creando momentos y esmaltados de gel de larga duración"
  },
  {
    value: "4.8/5",
    label: "CALIFICACIÓN",
    detail: "De satisfacción basada en la dedicación de Nicky y el cuidado del salón"
  },
  {
    value: "14+",
    label: "RESEÑAS",
    detail: "Clientes felices que recomiendan nuestra atención y detalle profesional"
  },
  {
    value: "M&P",
    label: "MANOS & PIES",
    detail: "Tratamiento completo con acabados impecables que realzan tu poder"
  }
];

export const SERVICES: Service[] = [
  {
    id: "service-01",
    number: "01",
    title: "MANICURE EN GEL",
    description: "Esmaltado efecto gel de larga duración para unas manos cuidadas, sanas y con un acabado impecable de alta gama.",
    icon: "Sparkles"
  },
  {
    id: "service-02",
    number: "02",
    title: "PEDICURE EN GEL",
    description: "Cuidado profesional profundo y esmaltado de larga duración para que tus pies luzcan y se sientan espectaculares.",
    icon: "Heart"
  },
  {
    id: "service-03",
    number: "03",
    title: "NAIL ART",
    description: "Diseños personalizados, sofisticados y meticulosamente pintados a mano para expresar tu estilo único.",
    icon: "Crown"
  },
  {
    id: "service-04",
    number: "04",
    title: "SERVICIO A DOMICILIO",
    description: "Disfruta de la experiencia y el ritual de Pretty House Nails desde la comodidad de tu hogar en Piura.",
    note: "Consulta disponibilidad y cobertura para servicio a domicilio.",
    icon: "Home"
  }
];

export const IMAGES = {
  logo: "/src/assets/images/brand_logo_1786315089347.jpg",
  hero: "/src/assets/images/hero_manicure_1786315105361.jpg",
  salon: "/src/assets/images/salon_interior_1786315097580.jpg",
  pedicure: "/src/assets/images/elegant_pedicure_1786315113267.jpg",
  burgundy: "/src/assets/images/burgundy_nails_1786315130006.jpg",
  frenchFlowers: "/src/assets/images/french_flowers_nails_1786315138189.jpg"
};

export const GALLERY: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Detalle Francés Dorado",
    subtitle: "French Manicure",
    image: IMAGES.hero,
    aspectClass: "aspect-[3/4]"
  },
  {
    id: "gallery-2",
    title: "Burgos & Detalles de Encaje",
    subtitle: "Burgundy Nail Art",
    image: IMAGES.burgundy,
    aspectClass: "aspect-square"
  },
  {
    id: "gallery-3",
    title: "Pedicure Soft Pink",
    subtitle: "Gel Pedicure",
    image: IMAGES.pedicure,
    aspectClass: "aspect-square"
  },
  {
    id: "gallery-4",
    title: "El Taller & Experiencia",
    subtitle: "Pretty House Nails Salon",
    image: IMAGES.salon,
    aspectClass: "aspect-[4/3]"
  },
  {
    id: "gallery-5",
    title: "Esmaltado Clásico con Flores",
    subtitle: "Fino Arte Floral",
    image: IMAGES.frenchFlowers,
    aspectClass: "aspect-square"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    stars: 5,
    author: "Mafer Paredes",
    text: "Desde el momento en que llegué, me hicieron sentir bienvenida y cuidada. La calidad de los materiales que utiliza Nicky es impecable, y se nota que pone dedicación en cada detalle.",
    tag: "Reseña de Google Maps"
  },
  {
    id: "test-2",
    stars: 5,
    author: "Andrea G.",
    text: "Increíble esmaltado en gel. Mis manos se ven súper sofisticadas y el esmalte dura perfectamente más de 2 semanas sin perder el brillo. El ambiente es un sueño.",
    tag: "Atención al detalle"
  },
  {
    id: "test-3",
    stars: 5,
    author: "Sofía M.",
    text: "El salón es un oasis de paz en Piura. Súper higiénico, la atención de Nicky es súper amable y dedicada. Te sientes poderosa y consentida.",
    tag: "Limpieza & Manicuras"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "¿Necesito cita previa?",
    answer: "Sí, para brindarte la atención detallada, tranquila y de alta calidad que nos caracteriza, trabajamos exclusivamente bajo cita programada. Te recomendamos reservar con anticipación."
  },
  {
    id: "faq-2",
    question: "¿Ofrecen servicio a domicilio?",
    answer: "Sí, ofrecemos servicio a domicilio para que disfrutes del ritual Pretty House Nails en la comodidad de tu hogar. Consulta disponibilidad escribiéndonos por WhatsApp."
  },
  {
    id: "faq-3",
    question: "¿En qué zonas realizan servicio a domicilio?",
    answer: "Las zonas de cobertura y los horarios de servicio a domicilio en Piura se coordinan según disponibilidad. Consúltanos por WhatsApp para conocer la información actualizada para tu dirección."
  },
  {
    id: "faq-4",
    question: "¿Cuánto dura el esmaltado en gel?",
    answer: "Nuestra técnica especializada de aplicación con esmalte de gel de alta calidad ofrece una duración impecable promedio de 2 a 3 semanas, manteniendo el brillo del primer día."
  },
  {
    id: "faq-5",
    question: "¿Qué cuidados debo tener después de la aplicación?",
    answer: "Te aconsejamos evitar usar las uñas para abrir objetos, evitar el contacto directo prolongado con productos químicos fuertes (usa guantes) y mantener las manos hidratadas."
  },
  {
    id: "faq-6",
    question: "¿Qué métodos de pago aceptan?",
    answer: "Aceptamos Yape, Plin, transferencias bancarias directas y efectivo. Consúltanos por WhatsApp para brindarte los detalles de pago actualizados."
  },
  {
    id: "faq-7",
    question: "¿Cómo puedo reservar mi cita?",
    answer: "¡Es muy fácil! Simplemente haz clic en el botón 'RESERVAR MI CITA' en la web, lo cual abrirá un chat directo de WhatsApp con nuestro número (981 000 741) para coordinar tu día y hora."
  }
];

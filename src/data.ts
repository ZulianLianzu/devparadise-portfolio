import type { AppIcon } from './components/Icons'
import {
  IconPhone,
  IconDesktop,
  IconBotChat,
  IconFlow,
  IconBag,
  IconBoxCheck,
  IconChartArrow,
  IconCodeBrackets,
} from './components/Icons'

export const WHATSAPP_CU = 'https://wa.me/5352946005'
export const WHATSAPP_ALT = 'https://wa.me/5355819421'
export const EMAIL = 'devparadise0211@gmail.com'
export const AKDUSHOP = 'https://akdushop.vercel.app'

export const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
]

export const services: {
  icon: AppIcon
  title: string
  description: string
  items: string[]
}[] = [
  {
    icon: IconPhone,
    title: 'Apps Android con Flutter',
    description:
      'Aplicaciones móviles ágiles, con rendimiento nativo y listas para publicar en las tiendas.',
    items: ['Diseño UI/UX', 'Desarrollo con Flutter', 'Publicación en tiendas', 'Actualizaciones y soporte'],
  },
  {
    icon: IconDesktop,
    title: 'Aplicaciones de escritorio Windows',
    description:
      'Herramientas internas, paneles y sistemas pensados para tu operación diaria.',
    items: ['Inventario y ventas', 'Reportes y dashboard', 'Integración con bases de datos', 'Instalación y capacitación'],
  },
  {
    icon: IconBotChat,
    title: 'Automatización e IA para tu negocio',
    description:
      'Atención por WhatsApp, respuesta automática a consultas y menos tareas repetitivas.',
    items: ['Bots de WhatsApp', 'Preguntas frecuentes', 'Reportes automáticos', 'Integraciones entre sistemas'],
  },
  {
    icon: IconFlow,
    title: 'Soluciones a medida',
    description:
      'Si no existe, lo construimos: integraciones, migración de datos, APIs y mejoras de procesos.',
    items: ['Integraciones a medida', 'Migración de datos', 'APIs y conectores', 'Optimización de procesos'],
  },
]

export const projects: {
  title: string
  category: string
  description: string
  tags: string[]
  icon: AppIcon
  visual: string
  featured?: boolean
  url?: string
}[] = [
  {
    title: 'Akdushop',
    category: 'Tienda virtual',
    description:
      'Comercio electrónico con mayor velocidad en la atención a clientes y una gestión de stock sencilla.',
    tags: ['E-commerce', 'Stock', 'Atención al cliente'],
    icon: IconBag,
    visual: 'from-brand-500 to-sky-400',
    featured: true,
    url: AKDUSHOP,
  },
  {
    title: 'Sistema de inventario',
    category: 'Gestión interna',
    description:
      'Control de existencias, entradas y salidas con reportes claros para tomar decisiones rápidas.',
    tags: ['Inventario', 'Reportes'],
    icon: IconBoxCheck,
    visual: 'from-brand-400 to-brand-600',
  },
  {
    title: 'App Android de ventas',
    category: 'Android · Flutter',
    description:
      'Aplicación móvil para registrar ventas y consultar productos incluso sin conexión.',
    tags: ['Flutter', 'Android', 'Offline'],
    icon: IconPhone,
    visual: 'from-sky-400 to-brand-500',
  },
  {
    title: 'Automatización de WhatsApp',
    category: 'Atención al cliente',
    description:
      'Respuestas automáticas a consultas frecuentes y derivación inteligente al equipo humano.',
    tags: ['WhatsApp', 'Bot', 'IA'],
    icon: IconBotChat,
    visual: 'from-brand-500 to-indigo-500',
  },
  {
    title: 'Panel de reportes',
    category: 'Datos y decisiones',
    description:
      'Dashboard con indicadores clave de ventas, clientes e inventario en un solo lugar.',
    tags: ['Dashboard', 'Analytics'],
    icon: IconChartArrow,
    visual: 'from-sky-500 to-brand-600',
  },
  {
    title: 'Aplicación de escritorio Windows',
    category: 'Escritorio',
    description:
      'Herramienta de escritorio para procesos internos, reduce pasos manuales y errores.',
    tags: ['Windows', 'Procesos'],
    icon: IconDesktop,
    visual: 'from-brand-600 to-sky-500',
  },
]

export const testimonials: { quote: string; sector: string }[] = [
  {
    quote:
      'Antes tardábamos horas en responder consultas por WhatsApp. Ahora las respuestas llegan al instante y el equipo solo interviene cuando hace falta.',
    sector: 'Comercio minorista',
  },
  {
    quote:
      'El sistema de inventario nos quitó un problema de encima. Sabemos cuánto stock hay y qué se vendió sin revisar papeles ni planes de Excel.',
    sector: 'Distribuidora',
  },
  {
    quote:
      'Nos atendieron con seriedad y profesionalismo desde el primer día. La aplicación de escritorio hizo nuestro trabajo diario mucho más rápido.',
    sector: 'Servicios profesionales',
  },
]

export const reasons: { icon: AppIcon; title: string; description: string }[] = [
  {
    icon: IconCodeBrackets,
    title: 'Más de 7 años en la industria',
    description: 'Experiencia real resolviendo problemas de negocio con tecnología.',
  },
  {
    icon: IconBotChat,
    title: 'Atención más rápida',
    description: 'Automatizamos lo repetitivo para que tu equipo responda antes.',
  },
  {
    icon: IconBoxCheck,
    title: 'Stock y ventas bajo control',
    description: 'Información clara y actualizada para decidir con confianza.',
  },
  {
    icon: IconFlow,
    title: 'Soluciones hechas a tu medida',
    description: 'No vendemos plantillas: construimos lo que tu operación necesita.',
  },
]

export const steps = [
  {
    title: 'Conversamos',
    description: 'Entendemos tu negocio, tus necesidades y el resultado que esperas.',
  },
  {
    title: 'Diseñamos',
    description: 'Definimos la solución, el flujo y la experiencia de uso.',
  },
  {
    title: 'Construimos',
    description: 'Desarrollamos, probamos y ajustamos hasta que todo funcione.',
  },
  {
    title: 'Entregamos y acompañamos',
    description: 'Publicamos, capacitamos y seguimos contigo después del lanzamiento.',
  },
]

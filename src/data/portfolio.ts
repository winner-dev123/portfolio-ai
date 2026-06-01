export type ProjectCategory = "appsheet" | "fullstack" | "automation" | "ai";

export interface Project {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  category: ProjectCategory;
  tags: string[];
  url: string;
  image: string;
  imageCredit: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const profile = {
  name: "Eduardo Damas Dos Santos Monteiro",
  role: "Desarrollador Full-Stack & AppSheet",
  yearsExperience: 8,
  tagline:
    "Amplío sistemas en AppSheet conectados a Google Sheets: relaciones complejas, automatizaciones, PDFs y módulos analíticos con IA — entregas llave en mano.",
  about: [
    "Soy desarrollador full-stack con más de 8 años de experiencia. Me especializo en expandir aplicaciones AppSheet existentes, estructurar la lógica de negocio y automatizar procesos comerciales y logísticos.",
    "He implementado directorios centralizados de clientes y proveedores con relaciones Ref al catálogo, carga masiva de precios vía CSV/Excel, módulos Maestro-Detalle (IsPartOf) para cotizaciones y ventas, cálculo automático de comisiones y generación de PDFs con AppSheet Automations.",
    "También integro capacidades de IA y geolocalización (Google Cloud y APIs externas) para recomendaciones de compra y logística en tiempo real. Comunicación fluida en español en cada etapa del proyecto.",
  ],
  focusAreas: [
    "AppSheet · Google Sheets · Ref & IsPartOf",
    "Actions · Bots · Automations & PDFs",
    "IA predictiva · Geolocalización",
    "Full-Stack · APIs · Integraciones",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AppSheet & operaciones",
    items: [
      "Relaciones Ref complejas",
      "Maestro-Detalle (IsPartOf)",
      "Actions y carga masiva CSV/Excel",
      "Bots y AppSheet Automations",
      "Plantillas PDF (OC, notas de entrega)",
    ],
  },
  {
    title: "Datos & automatización",
    items: [
      "Google Sheets como backend",
      "Comisiones y reglas de negocio",
      "Google Apps Script",
      "Webhooks e integraciones",
    ],
  },
  {
    title: "IA & analítica",
    items: [
      "Google Cloud AI / Vertex",
      "Recomendaciones por precio y distancia",
      "Dashboards y KPIs",
      "APIs REST externas",
    ],
  },
  {
    title: "Full-Stack",
    items: [
      "React · TypeScript · Node.js",
      "PostgreSQL · MongoDB",
      "AWS · Docker · CI/CD",
      "Diseño responsive y accesible",
    ],
  },
];

/** Icon-only links — update hrefs to your real profiles. No visible contact text. */
export const socialLinks = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/eduardodamas",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eduardodamas",
  },
  {
    id: "portfolio",
    label: "Portafolio en línea",
    href: "https://eduardodamas.dev",
  },
] as const;

export const projects: Project[] = [
  {
    id: "appsheet-commercial",
    title: "Plataforma Comercial AppSheet — Clientes, Proveedores y Catálogo",
    summary:
      "Expansión de aplicación base en AppSheet + Google Sheets para microempresa: directorios centralizados vinculados al catálogo de productos y documentos comerciales mediante relaciones Ref.",
    highlights: [
      "Modelo de datos unificado clientes / proveedores / productos",
      "Refs al catálogo y a documentos (cotizaciones, OC, entregas)",
      "Roles por vendedor con porcentaje de comisión en perfil",
      "Entrega operativa llave en mano para equipo comercial",
    ],
    category: "appsheet",
    tags: ["AppSheet", "Google Sheets", "Ref", "B2B"],
    url: "https://github.com/eduardodamas/appsheet-commercial-platform",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — Campaign Creators",
  },
  {
    id: "price-bulk-import",
    title: "Carga Rápida de Listas de Precios",
    summary:
      "Acción de actualización masiva de costos y precios de venta del catálogo completo mediante importación CSV/Excel, con validación y registro de auditoría.",
    highlights: [
      "Action dedicada para importación masiva",
      "Mapeo de columnas costo / precio / SKU",
      "Validación previa y reporte de filas con error",
      "Reducción de tiempo de actualización de horas a minutos",
    ],
    category: "appsheet",
    tags: ["CSV", "Excel", "Actions", "Catálogo"],
    url: "https://github.com/eduardodamas/appsheet-bulk-pricing",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — Luke Chesser",
  },
  {
    id: "quotes-sales-commissions",
    title: "Cotizaciones, Ventas y Comisiones Automatizadas",
    summary:
      "Módulo Maestro-Detalle (IsPartOf) para notas con múltiples líneas de producto y cálculo automático de comisiones por vendedor según su perfil.",
    highlights: [
      "Cotizaciones y ventas con IsPartOf ágil",
      "Totales, descuentos e impuestos en tiempo real",
      "Comisión calculada por venta desde % en perfil",
      "Historial por cliente y vendedor",
    ],
    category: "appsheet",
    tags: ["IsPartOf", "Ventas", "Comisiones", "Automatización"],
    url: "https://github.com/eduardodamas/appsheet-sales-commissions",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — rupixen",
  },
  {
    id: "pdf-automations",
    title: "PDFs Automatizados — Órdenes de Compra y Notas de Entrega",
    summary:
      "AppSheet Automations con plantillas imprimibles para órdenes de compra a proveedores y notas de entrega al despacho de mercancía.",
    highlights: [
      "Plantillas PDF con branding del cliente",
      "Disparo automático al confirmar OC o despacho",
      "Adjunto en registro y notificación al equipo",
      "Trazabilidad documental para logística",
    ],
    category: "automation",
    tags: ["Automations", "PDF", "Logística", "Proveedores"],
    url: "https://github.com/eduardodamas/appsheet-pdf-automations",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — CHUTTERSNAP",
  },
  {
    id: "ai-procurement-geo",
    title: "Toma de Decisiones con IA y Geolocalización",
    summary:
      "Módulo inteligente que cruza precios de proveedores y distancia/ubicación para recomendar la mejor opción de compra y ruta logística.",
    highlights: [
      "Scoring multi-criterio: precio, distancia, plazo",
      "Integración Google Cloud / APIs de mapas",
      "Recomendaciones en pantalla de compra",
      "Base para modelos predictivos de demanda",
    ],
    category: "ai",
    tags: ["IA", "Geolocalización", "Google Cloud", "Compras"],
    url: "https://github.com/eduardodamas/appsheet-ai-procurement",
    image:
      "https://images.unsplash.com/photo-1524661135492-de59c229a94e?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — NASA",
  },
  {
    id: "ecommerce-platform",
    title: "Plataforma E-commerce Full-Stack",
    summary:
      "Tienda en línea con catálogo, carrito, pasarela de pago y panel administrativo — proyecto fuera del ecosistema AppSheet que demuestra capacidad full-stack.",
    highlights: [
      "React + Node.js + PostgreSQL",
      "Stripe y gestión de inventario",
      "Panel de pedidos y reportes",
      "Despliegue en AWS con CI/CD",
    ],
    category: "fullstack",
    tags: ["React", "Node.js", "PostgreSQL", "AWS"],
    url: "https://github.com/eduardodamas/ecommerce-platform",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — CardMapr.nl",
  },
  {
    id: "health-dashboard",
    title: "Dashboard de Telemedicina y Citas",
    summary:
      "Aplicación web para clínicas: agenda de citas, historial de pacientes y métricas operativas en tiempo real.",
    highlights: [
      "Calendario multi-profesional",
      "Roles médico / administración",
      "Gráficos de ocupación y SLA",
      "Cumplimiento de buenas prácticas de datos",
    ],
    category: "fullstack",
    tags: ["Healthcare", "Dashboard", "TypeScript"],
    url: "https://github.com/eduardodamas/health-telemed-dashboard",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — National Cancer Institute",
  },
  {
    id: "fintech-payments-api",
    title: "API de Pagos y Conciliación FinTech",
    summary:
      "Microservicios para procesamiento de transacciones, webhooks de conciliación y reportes regulatorios.",
    highlights: [
      "REST + colas de mensajes",
      "Idempotencia y reintentos",
      "Auditoría y logs estructurados",
      "Documentación OpenAPI",
    ],
    category: "fullstack",
    tags: ["FinTech", "API", "Node.js", "Seguridad"],
    url: "https://github.com/eduardodamas/fintech-payments-api",
    image:
      "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1200&q=80",
    imageCredit: "Unsplash — m.",
  },
  {
    id: "inventory-saas",
    title: "SaaS Multi-tenant de Inventario",
    summary:
      "Sistema cloud para PYMES con almacenes, movimientos de stock y alertas de reorden — arquitectura escalable multi-empresa.",
    highlights: [
      "Tenancy por organización",
      "Sincronización con hojas de cálculo",
      "Alertas por umbral mínimo",
      "Exportación y APIs para ERPs",
    ],
    category: "fullstack",
    tags: ["SaaS", "Inventario", "Multi-tenant"],
    url: "https://github.com/eduardodamas/inventory-saas",
    image:
      "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1200",
    imageCredit: "Pexels — Tiger Lily",
  },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  appsheet: "AppSheet · Alineado al proyecto",
  automation: "Automatización & documentos",
  ai: "IA & analítica",
  fullstack: "Otros sectores · Full-Stack",
};

export const jdModules = [
  {
    title: "Base de datos clientes y proveedores",
    description: "Directorios centralizados con Ref al catálogo y documentos comerciales.",
  },
  {
    title: "Carga rápida de listas de precios",
    description: "Actualización masiva vía CSV/Excel con Actions dedicadas.",
  },
  {
    title: "Cotizaciones y ventas",
    description: "Maestro-Detalle IsPartOf para agregar productos con agilidad.",
  },
  {
    title: "Comisiones",
    description: "Cálculo automático según % del vendedor en su perfil.",
  },
  {
    title: "PDFs automatizados",
    description: "OC para proveedores y notas de entrega para despacho.",
  },
  {
    title: "IA y geolocalización",
    description: "Recomendaciones de compra y logística por precio y distancia.",
  },
];

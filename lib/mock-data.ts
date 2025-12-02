// Datos simulados para el CRM
export interface Cliente {
  id: string
  nombre: string
  email: string
  telefono: string
  empresa?: string
  estado: "activo" | "inactivo" | "prospecto"
  fechaRegistro: string
}

export interface Poliza {
  id: string
  numeroPoliza: string // No. Póliza
  inicioVigencia: string // Inicio de vigencia
  nombreCliente: string // Nombre del cliente
  necesidadAtendida: string // Necesidad atendida
  nombrePlan: string // Nombre del Plan
  moneda: "MXN" | "USD" | "EUR" // Moneda
  formaPago: "Mensual" | "Trimestral" | "Semestral" | "Anual" | "Pago Único" // Forma de pago
  medioPago: "Transferencia" | "Tarjeta" | "Efectivo" | "Cheque" | "Domiciliación" // Medio de pago
  fechaPagoCobro: string // Fecha de pago/cobro
  alternativasInversion: string // Alternativas de inversión vigentes
  observaciones: string // Observaciones y necesidades pendientes
  clienteId?: string // Referencia al cliente (opcional para compatibilidad)
  estado?: "vigente" | "vencida" | "cancelada" | "renovada" // Estado (opcional)
}

export interface Prospecto {
  id: string
  nombre: string // Nombre
  estatus: "Nuevo" | "Contactado" | "Calificado" | "Propuesta" | "Negociación" | "Ganado" | "Perdido" | "En seguimiento" // Estatus
  primerContacto: string // Primer contacto (fecha)
  citaInicial: string // Cita inicial (fecha)
  temasInteres: string // Temas de Interés
  citaCierre: string // Cita de cierre (fecha)
  fuenteReferencia: string // Fuente de referencia
  resultado: string // Resultado
  companiaElegida: string // Compañía elegida
  observaciones: string // Observaciones y comentarios
  // Campos adicionales para compatibilidad
  email?: string
  telefono?: string
  empresa?: string
}

export interface Cita {
  id: string
  titulo: string
  clienteId: string
  prospectoId?: string
  fecha: string
  hora: string
  tipo: "reunion" | "llamada" | "seguimiento" | "renovacion"
  estado: "pendiente" | "completada" | "cancelada"
  notas?: string
}

export interface Cobranza {
  id: string
  polizaId: string
  clienteId: string
  monto: number
  fechaVencimiento: string
  estado: "pendiente" | "pagado" | "vencido"
  metodoPago?: string
}

// Datos mock
export const mockClientes: Cliente[] = [
  {
    id: "1",
    nombre: "Juan Pérez",
    email: "juan@example.com",
    telefono: "555-0101",
    empresa: "Tech Solutions",
    estado: "activo",
    fechaRegistro: "2024-01-15",
  },
  {
    id: "2",
    nombre: "María García",
    email: "maria@example.com",
    telefono: "555-0102",
    empresa: "Innovate Corp",
    estado: "activo",
    fechaRegistro: "2024-02-20",
  },
  {
    id: "3",
    nombre: "Carlos López",
    email: "carlos@example.com",
    telefono: "555-0103",
    estado: "prospecto",
    fechaRegistro: "2024-03-10",
  },
  {
    id: "4",
    nombre: "Ana Martínez",
    email: "ana@example.com",
    telefono: "555-0104",
    empresa: "Global Services",
    estado: "activo",
    fechaRegistro: "2024-01-05",
  },
  {
    id: "5",
    nombre: "Roberto Sánchez",
    email: "roberto@example.com",
    telefono: "555-0105",
    estado: "inactivo",
    fechaRegistro: "2023-11-20",
  },
]

export const mockPolizas: Poliza[] = [
  {
    id: "1",
    numeroPoliza: "POL-2024-001",
    inicioVigencia: "2024-01-15",
    nombreCliente: "Juan Pérez",
    necesidadAtendida: "Protección patrimonial y legado familiar",
    nombrePlan: "Plan Legacy Premium - Vida",
    moneda: "MXN",
    formaPago: "Anual",
    medioPago: "Transferencia",
    fechaPagoCobro: "15 de cada mes",
    alternativasInversion: "Fondos de inversión conservadores, CETES",
    observaciones: "Cliente interesado en incrementar cobertura. Revisar opciones de inversión adicionales.",
    clienteId: "1",
    estado: "vigente",
  },
  {
    id: "2",
    numeroPoliza: "POL-2024-002",
    inicioVigencia: "2024-02-20",
    nombreCliente: "María García",
    necesidadAtendida: "Protección vehicular y responsabilidad civil",
    nombrePlan: "Plan Wealth Auto Plus",
    moneda: "MXN",
    formaPago: "Mensual",
    medioPago: "Domiciliación",
    fechaPagoCobro: "20 de cada mes",
    alternativasInversion: "N/A",
    observaciones: "Renovación automática activada. Cliente satisfecho con el servicio.",
    clienteId: "2",
    estado: "vigente",
  },
  {
    id: "3",
    numeroPoliza: "POL-2024-003",
    inicioVigencia: "2024-01-05",
    nombreCliente: "Ana Martínez",
    necesidadAtendida: "Gastos médicos mayores y hospitalización",
    nombrePlan: "Plan Salud Ejecutivo",
    moneda: "USD",
    formaPago: "Trimestral",
    medioPago: "Tarjeta",
    fechaPagoCobro: "5 de enero, abril, julio, octubre",
    alternativasInversion: "Cuenta de ahorro médico, HSA",
    observaciones: "Pendiente: Evaluar inclusión de familiares en la póliza.",
    clienteId: "4",
    estado: "vigente",
  },
  {
    id: "4",
    numeroPoliza: "POL-2023-045",
    inicioVigencia: "2023-12-01",
    nombreCliente: "Juan Pérez",
    necesidadAtendida: "Protección de bienes inmuebles",
    nombrePlan: "Plan Hogar Seguro",
    moneda: "MXN",
    formaPago: "Anual",
    medioPago: "Transferencia",
    fechaPagoCobro: "1 de diciembre",
    alternativasInversion: "N/A",
    observaciones: "Próxima renovación en diciembre 2024. Considerar actualización de suma asegurada.",
    clienteId: "1",
    estado: "vigente",
  },
  {
    id: "5",
    numeroPoliza: "POL-2023-030",
    inicioVigencia: "2023-11-20",
    nombreCliente: "Roberto Sánchez",
    necesidadAtendida: "Seguro de vida y ahorro",
    nombrePlan: "Plan Vida + Inversión",
    moneda: "MXN",
    formaPago: "Mensual",
    medioPago: "Cheque",
    fechaPagoCobro: "20 de cada mes",
    alternativasInversion: "Fondos mixtos, bonos gubernamentales",
    observaciones: "Póliza vencida. Cliente no renovó. Pendiente contacto para reactivación.",
    clienteId: "5",
    estado: "vencida",
  },
]

export const mockProspectos: Prospecto[] = [
  {
    id: "1",
    nombre: "Laura Fernández González",
    estatus: "Propuesta",
    primerContacto: "2024-03-15",
    citaInicial: "2024-03-20",
    temasInteres: "Protección patrimonial, seguro de vida, planificación de legado",
    citaCierre: "2024-04-10",
    fuenteReferencia: "Referido por cliente actual - Juan Pérez",
    resultado: "En proceso de análisis de propuesta",
    companiaElegida: "Por definir",
    observaciones: "Cliente con alto interés en protección familiar. Solicitó cotización para seguro de vida con inversión. Próxima reunión para revisar opciones de fondos.",
    email: "laura.fernandez@example.com",
    telefono: "555-0201",
    empresa: "StartUp Inc",
  },
  {
    id: "2",
    nombre: "Pedro Ramírez Soto",
    estatus: "Calificado",
    primerContacto: "2024-03-20",
    citaInicial: "2024-03-25",
    temasInteres: "Seguro vehicular, responsabilidad civil, protección de activos",
    citaCierre: "2024-04-15",
    fuenteReferencia: "LinkedIn - Campaña digital",
    resultado: "Calificado como prospecto de alto valor",
    companiaElegida: "Evaluando opciones",
    observaciones: "Empresario con flota de 5 vehículos. Busca cobertura integral. Interesado en paquete empresarial.",
    email: "pedro.ramirez@example.com",
    telefono: "555-0202",
  },
  {
    id: "3",
    nombre: "Sofía Torres Méndez",
    estatus: "Negociación",
    primerContacto: "2024-03-10",
    citaInicial: "2024-03-12",
    temasInteres: "Póliza empresarial, gastos médicos mayores, vida grupo",
    citaCierre: "2024-04-05",
    fuenteReferencia: "Evento de networking - Cámara de Comercio",
    resultado: "Negociando términos y condiciones",
    companiaElegida: "Seguros ABC (tentativo)",
    observaciones: "Directora de Design Studio con 15 empleados. Requiere póliza colectiva. Presupuesto aprobado. Pendiente firma de contrato.",
    email: "sofia.torres@designstudio.com",
    telefono: "555-0203",
    empresa: "Design Studio",
  },
  {
    id: "4",
    nombre: "Miguel Ángel Herrera",
    estatus: "Contactado",
    primerContacto: "2024-03-25",
    citaInicial: "2024-04-02",
    temasInteres: "Ahorro para retiro, inversión a largo plazo, protección familiar",
    citaCierre: "Pendiente",
    fuenteReferencia: "Página web - Formulario de contacto",
    resultado: "Primera cita agendada",
    companiaElegida: "N/A",
    observaciones: "Profesionista de 35 años. Interesado en planificación financiera integral. Solicita información sobre planes de retiro y ahorro.",
    email: "miguel.herrera@example.com",
    telefono: "555-0204",
  },
  {
    id: "5",
    nombre: "Carolina Jiménez Ruiz",
    estatus: "Ganado",
    primerContacto: "2024-02-10",
    citaInicial: "2024-02-15",
    temasInteres: "Gastos médicos mayores, protección familiar",
    citaCierre: "2024-03-01",
    fuenteReferencia: "Referido por María García",
    resultado: "Cliente convertido exitosamente",
    companiaElegida: "Seguros XYZ",
    observaciones: "Contrató Plan Salud Familiar Premium. Póliza iniciada el 01/03/2024. Cliente muy satisfecho. Potencial para cross-selling de otros productos.",
    email: "carolina.jimenez@example.com",
    telefono: "555-0205",
  },
  {
    id: "6",
    nombre: "Roberto Castillo Vega",
    estatus: "Perdido",
    primerContacto: "2024-01-20",
    citaInicial: "2024-01-25",
    temasInteres: "Seguro de auto, hogar",
    citaCierre: "2024-02-10",
    fuenteReferencia: "Publicidad en redes sociales",
    resultado: "Eligió competencia por precio",
    companiaElegida: "Competidor - Seguros Low Cost",
    observaciones: "Prospecto muy sensible al precio. No valoró beneficios adicionales. Mantener en base de datos para futuras campañas.",
    email: "roberto.castillo@example.com",
    telefono: "555-0206",
  },
]

export const mockCitas: Cita[] = [
  {
    id: "1",
    titulo: "Reunión con Juan Pérez",
    clienteId: "1",
    fecha: "2024-04-15",
    hora: "10:00",
    tipo: "reunion",
    estado: "pendiente",
    notas: "Revisar renovación de póliza",
  },
  {
    id: "2",
    titulo: "Llamada con María García",
    clienteId: "2",
    fecha: "2024-04-16",
    hora: "14:00",
    tipo: "llamada",
    estado: "pendiente",
    notas: "Seguimiento de póliza de auto",
  },
  {
    id: "3",
    titulo: "Seguimiento Ana Martínez",
    clienteId: "4",
    fecha: "2024-04-17",
    hora: "11:00",
    tipo: "seguimiento",
    estado: "pendiente",
  },
]

export const mockCobranzas: Cobranza[] = [
  {
    id: "1",
    polizaId: "1",
    clienteId: "1",
    monto: 5000,
    fechaVencimiento: "2025-01-15",
    estado: "pendiente",
  },
  {
    id: "2",
    polizaId: "2",
    clienteId: "2",
    monto: 3000,
    fechaVencimiento: "2025-02-20",
    estado: "pendiente",
  },
  {
    id: "3",
    polizaId: "3",
    clienteId: "4",
    monto: 8000,
    fechaVencimiento: "2025-01-05",
    estado: "pendiente",
  },
  {
    id: "4",
    polizaId: "4",
    clienteId: "1",
    monto: 2000,
    fechaVencimiento: "2024-12-01",
    estado: "pendiente",
  },
  {
    id: "5",
    polizaId: "5",
    clienteId: "5",
    monto: 4500,
    fechaVencimiento: "2024-11-20",
    estado: "vencido",
  },
]

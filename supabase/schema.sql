-- ============================================
-- SCHEMA PARA CRM CIN CASTAÑEDA, LEGACY & WEALTH
-- ============================================

-- Tabla de Clientes
CREATE TABLE IF NOT EXISTS clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  email TEXT,
  telefono TEXT,
  empresa TEXT,
  estado TEXT CHECK (estado IN ('activo', 'inactivo', 'prospecto')) DEFAULT 'activo',
  fecha_registro TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de Pólizas (Concentrado de Clientes)
CREATE TABLE IF NOT EXISTS polizas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  numero_poliza TEXT NOT NULL UNIQUE,
  inicio_vigencia DATE NOT NULL,
  nombre_cliente TEXT NOT NULL,
  necesidad_atendida TEXT NOT NULL,
  nombre_plan TEXT NOT NULL,
  moneda TEXT CHECK (moneda IN ('MXN', 'USD', 'EUR')) DEFAULT 'MXN',
  forma_pago TEXT CHECK (forma_pago IN ('Mensual', 'Trimestral', 'Semestral', 'Anual', 'Pago Único')) DEFAULT 'Mensual',
  medio_pago TEXT CHECK (medio_pago IN ('Transferencia', 'Tarjeta', 'Efectivo', 'Cheque', 'Domiciliación')) DEFAULT 'Transferencia',
  fecha_pago_cobro TEXT NOT NULL,
  alternativas_inversion TEXT,
  observaciones TEXT,
  cliente_id UUID REFERENCES clientes(id) ON DELETE SET NULL,
  estado TEXT CHECK (estado IN ('vigente', 'vencida', 'cancelada', 'renovada')) DEFAULT 'vigente',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de Prospectos/Leads
CREATE TABLE IF NOT EXISTS prospectos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  estatus TEXT CHECK (estatus IN ('Nuevo', 'Contactado', 'Calificado', 'Propuesta', 'Negociación', 'Ganado', 'Perdido', 'En seguimiento')) DEFAULT 'Nuevo',
  primer_contacto DATE,
  cita_inicial DATE,
  temas_interes TEXT NOT NULL,
  cita_cierre DATE,
  fuente_referencia TEXT NOT NULL,
  resultado TEXT,
  compania_elegida TEXT,
  observaciones TEXT,
  email TEXT,
  telefono TEXT,
  empresa TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de Citas
CREATE TABLE IF NOT EXISTS citas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  cliente_id UUID REFERENCES clientes(id) ON DELETE CASCADE,
  prospecto_id UUID REFERENCES prospectos(id) ON DELETE CASCADE,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  tipo TEXT CHECK (tipo IN ('reunion', 'llamada', 'seguimiento', 'renovacion')) DEFAULT 'reunion',
  estado TEXT CHECK (estado IN ('pendiente', 'completada', 'cancelada')) DEFAULT 'pendiente',
  notas TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de Cobranza
CREATE TABLE IF NOT EXISTS cobranzas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poliza_id UUID REFERENCES polizas(id) ON DELETE CASCADE,
  cliente_id UUID REFERENCES clientes(id) ON DELETE CASCADE,
  monto DECIMAL(10, 2) NOT NULL,
  fecha_vencimiento DATE NOT NULL,
  estado TEXT CHECK (estado IN ('pendiente', 'pagado', 'vencido')) DEFAULT 'pendiente',
  metodo_pago TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para mejorar el rendimiento
CREATE INDEX IF NOT EXISTS idx_clientes_email ON clientes(email);
CREATE INDEX IF NOT EXISTS idx_clientes_estado ON clientes(estado);
CREATE INDEX IF NOT EXISTS idx_polizas_numero ON polizas(numero_poliza);
CREATE INDEX IF NOT EXISTS idx_polizas_cliente_id ON polizas(cliente_id);
CREATE INDEX IF NOT EXISTS idx_polizas_estado ON polizas(estado);
CREATE INDEX IF NOT EXISTS idx_prospectos_estatus ON prospectos(estatus);
CREATE INDEX IF NOT EXISTS idx_prospectos_email ON prospectos(email);
CREATE INDEX IF NOT EXISTS idx_citas_fecha ON citas(fecha);
CREATE INDEX IF NOT EXISTS idx_citas_cliente_id ON citas(cliente_id);
CREATE INDEX IF NOT EXISTS idx_citas_prospecto_id ON citas(prospecto_id);
CREATE INDEX IF NOT EXISTS idx_cobranzas_estado ON cobranzas(estado);
CREATE INDEX IF NOT EXISTS idx_cobranzas_fecha_vencimiento ON cobranzas(fecha_vencimiento);

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers para actualizar updated_at
CREATE TRIGGER update_clientes_updated_at BEFORE UPDATE ON clientes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_polizas_updated_at BEFORE UPDATE ON polizas
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_prospectos_updated_at BEFORE UPDATE ON prospectos
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_citas_updated_at BEFORE UPDATE ON citas
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cobranzas_updated_at BEFORE UPDATE ON cobranzas
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE polizas ENABLE ROW LEVEL SECURITY;
ALTER TABLE prospectos ENABLE ROW LEVEL SECURITY;
ALTER TABLE citas ENABLE ROW LEVEL SECURITY;
ALTER TABLE cobranzas ENABLE ROW LEVEL SECURITY;

-- Políticas de acceso (permitir todo por ahora, ajustar según necesidades de autenticación)
CREATE POLICY "Permitir lectura de clientes" ON clientes FOR SELECT USING (true);
CREATE POLICY "Permitir inserción de clientes" ON clientes FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización de clientes" ON clientes FOR UPDATE USING (true);
CREATE POLICY "Permitir eliminación de clientes" ON clientes FOR DELETE USING (true);

CREATE POLICY "Permitir lectura de polizas" ON polizas FOR SELECT USING (true);
CREATE POLICY "Permitir inserción de polizas" ON polizas FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización de polizas" ON polizas FOR UPDATE USING (true);
CREATE POLICY "Permitir eliminación de polizas" ON polizas FOR DELETE USING (true);

CREATE POLICY "Permitir lectura de prospectos" ON prospectos FOR SELECT USING (true);
CREATE POLICY "Permitir inserción de prospectos" ON prospectos FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización de prospectos" ON prospectos FOR UPDATE USING (true);
CREATE POLICY "Permitir eliminación de prospectos" ON prospectos FOR DELETE USING (true);

CREATE POLICY "Permitir lectura de citas" ON citas FOR SELECT USING (true);
CREATE POLICY "Permitir inserción de citas" ON citas FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización de citas" ON citas FOR UPDATE USING (true);
CREATE POLICY "Permitir eliminación de citas" ON citas FOR DELETE USING (true);

CREATE POLICY "Permitir lectura de cobranzas" ON cobranzas FOR SELECT USING (true);
CREATE POLICY "Permitir inserción de cobranzas" ON cobranzas FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualización de cobranzas" ON cobranzas FOR UPDATE USING (true);
CREATE POLICY "Permitir eliminación de cobranzas" ON cobranzas FOR DELETE USING (true);

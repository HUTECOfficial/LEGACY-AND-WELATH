# 🗄️ Configuración de Supabase - CRM Cin Castañeda

## ✅ Estado Actual

Supabase ha sido configurado exitosamente en el proyecto con las siguientes credenciales:

- **URL**: `https://dxamvqvszlrkoziqiidl.supabase.co`
- **Anon Key**: Configurada ✅
- **Service Role Key**: Configurada ✅

---

## 📋 Pasos Completados

### 1. Instalación
- ✅ Instalado `@supabase/supabase-js`
- ✅ Creado archivo `.env.local` con credenciales
- ✅ Creado cliente de Supabase en `lib/supabase.ts`

### 2. Esquemas de Base de Datos
- ✅ Creado `supabase/schema.sql` con todas las tablas
- ✅ Creado `supabase/seed.sql` con datos de ejemplo

---

## 🚀 Próximos Pasos

### Paso 1: Ejecutar el Schema en Supabase

1. Ve a tu proyecto en Supabase: https://supabase.com/dashboard/project/dxamvqvszlrkoziqiidl

2. En el menú lateral, ve a **SQL Editor**

3. Crea una nueva query y pega el contenido de `supabase/schema.sql`

4. Ejecuta el script (botón "Run" o Cmd/Ctrl + Enter)

5. Verifica que las tablas se crearon correctamente en la sección **Table Editor**

### Paso 2: Insertar Datos de Ejemplo

1. En **SQL Editor**, crea otra nueva query

2. Pega el contenido de `supabase/seed.sql`

3. Ejecuta el script

4. Verifica que los datos se insertaron en **Table Editor**

### Paso 3: Reiniciar el Servidor de Desarrollo

```bash
# Detener el servidor actual (Ctrl+C)
# Luego reiniciar
npm run dev
```

---

## 📊 Tablas Creadas

### 1. **clientes**
Información básica de clientes
- id, nombre, email, telefono, empresa, estado, fecha_registro

### 2. **polizas** (Concentrado de Clientes)
Todas las 11 categorías del concentrado:
- numero_poliza, inicio_vigencia, nombre_cliente
- necesidad_atendida, nombre_plan
- moneda, forma_pago, medio_pago, fecha_pago_cobro
- alternativas_inversion, observaciones
- cliente_id, estado

### 3. **prospectos** (Listado de Prospectos/Leads)
Todas las 10 categorías del listado:
- nombre, estatus
- primer_contacto, cita_inicial, cita_cierre
- temas_interes, fuente_referencia
- resultado, compania_elegida, observaciones
- email, telefono, empresa

### 4. **citas**
Gestión de citas y reuniones
- titulo, cliente_id, prospecto_id, fecha, hora
- tipo, estado, notas

### 5. **cobranzas**
Seguimiento de pagos
- poliza_id, cliente_id, monto
- fecha_vencimiento, estado, metodo_pago

---

## 🔐 Seguridad

### Row Level Security (RLS)
- ✅ Habilitado en todas las tablas
- ✅ Políticas permisivas configuradas (ajustar según necesidades)

### Variables de Entorno
```env
NEXT_PUBLIC_SUPABASE_URL=https://dxamvqvszlrkoziqiidl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc... (solo servidor)
```

⚠️ **Importante**: El archivo `.env.local` está en `.gitignore` y NO se sube a Git

---

## 🔄 Migración de Datos Mock a Supabase

### Archivos a Actualizar

Una vez que las tablas estén creadas en Supabase, necesitarás actualizar estos componentes para usar datos reales en lugar de mocks:

#### 1. Pólizas
- `components/clientes/polizas-table.tsx`
- `app/(dashboard)/clientes/page.tsx`

#### 2. Prospectos
- `components/prospeccion/prospectos-table.tsx`
- `components/prospeccion/kanban-board.tsx`
- `app/(dashboard)/prospeccion/page.tsx`

#### 3. Clientes
- `components/clientes/clientes-table.tsx`

---

## 📝 Ejemplo de Uso

### Leer Datos de Supabase

```typescript
import { supabase } from '@/lib/supabase'

// Obtener todas las pólizas
const { data: polizas, error } = await supabase
  .from('polizas')
  .select('*')
  .order('inicio_vigencia', { ascending: false })

// Obtener prospectos por estatus
const { data: prospectos } = await supabase
  .from('prospectos')
  .select('*')
  .eq('estatus', 'Propuesta')
```

### Insertar Datos

```typescript
// Crear nueva póliza
const { data, error } = await supabase
  .from('polizas')
  .insert({
    numero_poliza: 'POL-2024-006',
    nombre_cliente: 'Nuevo Cliente',
    necesidad_atendida: 'Protección familiar',
    // ... resto de campos
  })
  .select()
```

### Actualizar Datos

```typescript
// Actualizar estatus de prospecto
const { error } = await supabase
  .from('prospectos')
  .update({ estatus: 'Ganado' })
  .eq('id', prospectoId)
```

### Eliminar Datos

```typescript
// Eliminar póliza
const { error } = await supabase
  .from('polizas')
  .delete()
  .eq('id', polizaId)
```

---

## 🎯 Funcionalidades Implementadas

### Triggers Automáticos
- ✅ `updated_at` se actualiza automáticamente en cada modificación

### Índices
- ✅ Índices en campos frecuentemente consultados
- ✅ Mejora el rendimiento de búsquedas

### Constraints
- ✅ Validación de tipos (CHECK constraints)
- ✅ Valores por defecto
- ✅ Referencias foráneas (FOREIGN KEYS)

---

## 🔧 Comandos Útiles

### Verificar Conexión
```typescript
// En cualquier componente
import { supabase } from '@/lib/supabase'

const testConnection = async () => {
  const { data, error } = await supabase
    .from('clientes')
    .select('count')
  
  console.log('Conexión exitosa:', data)
}
```

### Ver Logs en Supabase
1. Ve a tu proyecto en Supabase
2. Menú lateral → **Logs**
3. Selecciona **Postgres Logs** para ver queries

---

## 📚 Datos de Ejemplo Incluidos

### Clientes: 5
- Juan Pérez (activo)
- María García (activo)
- Carlos López (prospecto)
- Ana Martínez (activo)
- Roberto Sánchez (inactivo)

### Pólizas: 5
- POL-2024-001 (Juan Pérez - Vida)
- POL-2024-002 (María García - Auto)
- POL-2024-003 (Ana Martínez - Salud)
- POL-2023-045 (Juan Pérez - Hogar)
- POL-2023-030 (Roberto Sánchez - Vida + Inversión)

### Prospectos: 6
- Laura Fernández (Propuesta)
- Pedro Ramírez (Calificado)
- Sofía Torres (Negociación)
- Miguel Ángel Herrera (Contactado)
- Carolina Jiménez (Ganado)
- Roberto Castillo (Perdido)

### Citas: 3
- Reunión con Juan Pérez
- Llamada con María García
- Seguimiento Ana Martínez

### Cobranzas: 5
- Una por cada póliza

---

## 🚨 Solución de Problemas

### Error: "Invalid API key"
- Verifica que las keys en `.env.local` sean correctas
- Reinicia el servidor de desarrollo

### Error: "relation does not exist"
- Asegúrate de haber ejecutado `schema.sql` en Supabase
- Verifica que las tablas existan en Table Editor

### Error: "permission denied"
- Revisa las políticas de RLS en Supabase
- Verifica que las políticas permitan las operaciones necesarias

### Datos no aparecen
- Verifica que `seed.sql` se haya ejecutado correctamente
- Revisa los datos en Table Editor de Supabase

---

## 📖 Recursos

- **Documentación Supabase**: https://supabase.com/docs
- **Supabase JS Client**: https://supabase.com/docs/reference/javascript
- **Dashboard del Proyecto**: https://supabase.com/dashboard/project/dxamvqvszlrkoziqiidl

---

## ✅ Checklist de Configuración

- [x] Instalar dependencias de Supabase
- [x] Crear archivo `.env.local` con credenciales
- [x] Crear cliente de Supabase
- [x] Crear esquemas SQL (schema.sql)
- [x] Crear datos de ejemplo (seed.sql)
- [ ] **Ejecutar schema.sql en Supabase Dashboard**
- [ ] **Ejecutar seed.sql en Supabase Dashboard**
- [ ] Reiniciar servidor de desarrollo
- [ ] Actualizar componentes para usar Supabase
- [ ] Probar conexión y operaciones CRUD
- [ ] Implementar autenticación (opcional)

---

**Última actualización**: Octubre 2025  
**Versión**: 1.0  
**Proyecto**: CRM Cin Castañeda, Legacy & Wealth

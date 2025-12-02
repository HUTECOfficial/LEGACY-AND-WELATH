# 🚀 Guía Rápida - CRM Cin Castañeda

## ✅ Sistema Listo para Producción

El CRM está **100% funcional** y conectado a Supabase. **SIN datos de ejemplo**.

---

## 🔧 Configuración Inicial (Una sola vez)

### 1. Ejecutar en Supabase SQL Editor

```sql
-- 1. Ejecutar reset.sql (limpia todo)
-- 2. Ejecutar schema.sql (crea las tablas)
```

**¡Listo!** La base de datos está vacía y lista para tus datos reales.

---

## 📊 Cómo Agregar Datos Reales

### Opción 1: Desde la Interfaz (Recomendado)

1. **Agregar Cliente**:
   - Ve a `/clientes`
   - Click en "Nuevo Cliente"
   - Llena el formulario
   - Guarda

2. **Agregar Póliza**:
   - Ve a `/clientes` → Pestaña "Pólizas"
   - Click en "Nueva Póliza"
   - Llena las 11 categorías
   - Guarda

3. **Agregar Prospecto**:
   - Ve a `/prospeccion`
   - Click en "Nuevo Prospecto"
   - Llena las 10 categorías
   - Guarda

4. **Agregar Cita**:
   - Ve a `/agenda`
   - Click en "Nueva Cita"
   - Llena el formulario
   - Guarda

5. **Agregar Cobranza**:
   - Ve a `/cobranza`
   - Click en "Nueva Cobranza"
   - Llena el formulario
   - Guarda

### Opción 2: Importación Masiva (SQL)

Si tienes muchos datos, puedes crear un script SQL:

```sql
-- Ejemplo: Insertar un cliente real
INSERT INTO clientes (nombre, email, telefono, empresa, estado) VALUES
  ('Nombre Real', 'email@real.com', '555-1234', 'Empresa Real', 'activo');

-- Ejemplo: Insertar una póliza real
INSERT INTO polizas (
  numero_poliza, inicio_vigencia, nombre_cliente, necesidad_atendida, 
  nombre_plan, moneda, forma_pago, medio_pago, fecha_pago_cobro, 
  alternativas_inversion, observaciones, estado
) VALUES (
  'POL-2025-001', '2025-01-01', 'Nombre Real',
  'Protección patrimonial', 'Plan Premium',
  'MXN', 'Mensual', 'Transferencia', '1 de cada mes',
  'Fondos de inversión', 'Observaciones reales', 'vigente'
);
```

---

## 🎯 Funcionalidades Disponibles

### ✅ Dashboard
- Métricas en tiempo real
- Gráficas dinámicas
- Resumen de actividad

### ✅ Clientes
- Crear/Editar/Eliminar clientes
- Ver historial de pólizas
- Búsqueda y filtros

### ✅ Pólizas (Concentrado)
- 11 categorías completas
- Vista detallada
- Búsqueda avanzada

### ✅ Prospección
- 10 categorías de leads
- Vista de tabla
- Vista Kanban
- Estadísticas del funnel

### ✅ Cobranza
- Gestión de pagos
- Análisis de utilidad
- Métricas financieras

### ✅ Agenda
- Calendario interactivo
- Gestión de citas
- Recordatorios

### ✅ Vigencias
- Timeline de vencimientos
- Alertas automáticas
- Planificación de renovaciones

---

## 🔄 Flujo de Trabajo Típico

### 1. Nuevo Cliente
```
1. Agregar cliente en /clientes
2. Crear póliza asociada
3. Programar cita de seguimiento
4. Configurar cobranza
```

### 2. Nuevo Prospecto
```
1. Agregar prospecto en /prospeccion
2. Agendar cita inicial
3. Mover por el Kanban según avance
4. Convertir a cliente cuando cierre
```

### 3. Renovación
```
1. Ver alertas en /vigencias
2. Contactar al cliente
3. Agendar cita de renovación
4. Actualizar póliza
```

---

## 📱 Acceso

```
http://localhost:3000
```

### Páginas Principales:
- `/` - Dashboard
- `/clientes` - Clientes y Pólizas
- `/prospeccion` - Prospectos/Leads
- `/cobranza` - Cobranza y Utilidad
- `/agenda` - Calendario y Citas
- `/vigencias` - Vencimientos y Renovaciones

---

## ⚡ Características Clave

### ✅ Sincronización en Tiempo Real
- Los cambios se reflejan inmediatamente
- Sin necesidad de recargar

### ✅ Estados Vacíos Claros
- Cuando no hay datos, se muestra mensaje claro
- No hay confusión

### ✅ Loading States
- Spinners mientras carga
- UX profesional

### ✅ Búsqueda y Filtros
- En todas las tablas
- Rápido y eficiente

### ✅ Diseño de Marca
- Colores de Cin Castañeda
- Tipografía elegante
- Interfaz profesional

---

## 🔐 Seguridad

- ✅ Row Level Security habilitado
- ✅ Credenciales en .env.local
- ✅ No se suben a Git

---

## 📊 Estructura de Datos

### Clientes
- Nombre, email, teléfono, empresa
- Estado (activo/inactivo/prospecto)

### Pólizas (11 categorías)
1. No. Póliza
2. Inicio de vigencia
3. Nombre del cliente
4. Necesidad atendida
5. Nombre del Plan
6. Moneda
7. Forma de pago
8. Medio de pago
9. Fecha de pago/cobro
10. Alternativas de inversión
11. Observaciones

### Prospectos (10 categorías)
1. Nombre
2. Estatus
3. Primer contacto
4. Cita inicial
5. Temas de Interés
6. Cita de cierre
7. Fuente de referencia
8. Resultado
9. Compañía elegida
10. Observaciones

### Citas
- Título, fecha, hora
- Cliente/Prospecto asociado
- Tipo y estado

### Cobranzas
- Monto, fecha vencimiento
- Estado (pendiente/pagado/vencido)
- Póliza asociada

---

## 🎉 ¡Listo para Usar!

El sistema está **completamente funcional** y listo para:
- ✅ Agregar tus clientes reales
- ✅ Gestionar pólizas reales
- ✅ Hacer seguimiento de prospectos
- ✅ Administrar cobranza
- ✅ Organizar tu agenda
- ✅ Controlar vigencias

**Sin datos de ejemplo. Todo vacío. Listo para producción.**

---

**Proyecto**: CRM Cin Castañeda, Legacy & Wealth  
**Estado**: ✅ PRODUCCIÓN READY  
**Versión**: 5.0 Final

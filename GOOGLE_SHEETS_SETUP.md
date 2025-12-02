# Configuración de Google Sheets para Cin Castañeda CRM

## Paso 1: Crear proyecto en Google Cloud

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita las siguientes APIs:
   - Google Sheets API
   - Google Drive API

## Paso 2: Crear cuenta de servicio

1. En Google Cloud Console, ve a "IAM & Admin" → "Service Accounts"
2. Crea una nueva cuenta de servicio:
   - Nombre: `sheets-service-account`
   - Descripción: "Acceso a Google Sheets para CRM"
3. Descarga la clave JSON (guárdala como `service-account.json`)

## Paso 3: Compartir hojas de cálculo

1. Abre tus hojas de Google Sheets:
   - INGRESOS: https://docs.google.com/spreadsheets/d/1oJyIkpXVCJ9WWa
   - GASTOS MENSUALES: https://docs.google.com/spreadsheets/d/1Xs1lTFbiJodblGoWmcWxv

2. Comparte cada hoja con la cuenta de servicio:
   - Click "Compartir"
   - Agrega el email de la cuenta de servicio
   - Da permisos de "Viewer"

## Paso 4: Configurar variables de entorno

Crea el archivo `.env.local`:

```env
# Google Cloud
GOOGLE_PROJECT_ID=tu-project-id
GOOGLE_SERVICE_ACCOUNT_EMAIL=sheets-service-account@tu-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY----------\nMIIIIkpXVCJf.eyJpc3MiIkpXVCJ9.eyJpc3IkpXVCJf.eyJpc3IkpXVCJf.eyJpc3IkpXVCJf.eyJpc3IkpXVCJf.eyJpc&-----ENDIIIIkpXVCJf.eyJpc&-----ENDoIkpXVCJf.eyJpc&-----END PRIVATE KEY-----\n"

# IDs IDs de tus spreadsheets
NEXT_PUBLIC_INGRESOS_SHEET_ID=1oJIIIIIIkpXVCJf.eyJpc&-----\nNEXT_PUBLIC_GASTOS_SHEET_ID=1oXJf.eyJpc&-----
```

## Paso 5: Actualizar IDs en el código

Edita `lib/google-sheets.ts` y reemplaza los IDs:

```typescript
export const SPREADSHEET_IDS = {
  INGRESOS: 'TU_ID_REAL_SPREADSHEET_ID',
  GASTOS: 'TU_REAL_SPREADSHEET_ID'
}
```

## Paso 6: Estructura recomendada para las hojas

### Hoja INGRESOS
Columnas (A-G):
- A: Fecha (YYYY-MM-DD)
- B: Concepto
- C: Cliente
- D: Monto (número)
- E: Moneda (MXN/USD)
- F: Tipo
- G: Estatus

### Hoja GASTOS MENSUALES
Columnas (A-G):
- A: Fecha (YYYY-MM-DD)
- B: Categoría
- C: Descripción
- D: Monto (número)
- E: Moneda (MXN/USD)
- F: Proveedor
- G: Estatus

## Paso 7: Probar la integración

```bash
npm run dev
```

Visita `/finanzas` para ver:
- Resumen financiero en tiempo real
- Tabla de ingresos
- Tabla de gastos
- Estado de sincronización

## Características implementadas

✅ **Sincronización en tiempo real**
- Webhooks para cambios instantáneos
- Pull automático cada 5 minutos
- Actualización manual con botón

✅ **Visualización de datos**
- Resumen financiero completo
- Filtros por categoría/estatus
- Métricas y tendencias
- Exportación automática

✅ **Seguridad**
- Autenticación con cuenta de servicio
- Solo lectura de las hojas
- Sin exposición de credenciales

## Troubleshooting

**Error: "Insufficient Permission"**
- Verifica que compartiste la hoja con la cuenta de servicio
- Verifica que la API está habilitada

**Error: "Spreadsheet not found"**
- Verifica que el ID del spreadsheet es correcto
- Verifica que la hoja existe y es accesible

**No se actualizan los datos**
- Revisa las variables de entorno
- Verifica la conexión a internet
- Intenta la actualización manual

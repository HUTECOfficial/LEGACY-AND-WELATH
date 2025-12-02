# 🗓️ Configuración de Google Calendar API

## 📋 Pasos para Integrar Google Calendar

### 1. Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Click en "Crear Proyecto" o selecciona un proyecto existente
3. Dale un nombre: "CRM Cin Castañeda"

### 2. Habilitar Google Calendar API

1. En el menú lateral, ve a **APIs y servicios** → **Biblioteca**
2. Busca "Google Calendar API"
3. Click en "Google Calendar API"
4. Click en **HABILITAR**

### 3. Crear Credenciales OAuth 2.0

1. Ve a **APIs y servicios** → **Credenciales**
2. Click en **+ CREAR CREDENCIALES** → **ID de cliente de OAuth**
3. Si es la primera vez, configura la pantalla de consentimiento:
   - Tipo de usuario: **Externo**
   - Nombre de la aplicación: **CRM Cin Castañeda**
   - Correo electrónico de asistencia: tu email
   - Ámbitos: Agregar **Google Calendar API** (../auth/calendar)
   - Usuarios de prueba: Agrega tu email (nicolaspinaya90@gmail.com)
   - Guardar y continuar

4. Crear ID de cliente OAuth:
   - Tipo de aplicación: **Aplicación web**
   - Nombre: **CRM Web Client**
   - Orígenes de JavaScript autorizados:
     - `http://localhost:3000`
     - Tu dominio de producción cuando lo tengas
   - URIs de redireccionamiento autorizados:
     - `http://localhost:3000`
   - Click en **CREAR**

5. Copia el **ID de cliente** que aparece

### 4. Crear API Key

1. En **Credenciales**, click en **+ CREAR CREDENCIALES** → **Clave de API**
2. Copia la **API Key** que aparece
3. (Opcional) Restringe la clave:
   - Restricciones de API: Google Calendar API

### 5. Configurar Variables de Entorno

Agrega estas variables a tu archivo `.env.local`:

```env
# Google Calendar API
NEXT_PUBLIC_GOOGLE_CLIENT_ID=tu-client-id-aqui.apps.googleusercontent.com
NEXT_PUBLIC_GOOGLE_API_KEY=tu-api-key-aqui
```

**⚠️ IMPORTANTE**: Reemplaza los valores con tus credenciales reales.

### 6. Reiniciar el Servidor

```bash
# Detén el servidor (Ctrl + C)
# Inicia de nuevo
npm run dev
```

---

## 🎯 Cómo Funciona

### Flujo de Autenticación

1. Usuario abre la página `/agenda`
2. Ve el botón "Conectar Google Calendar"
3. Click en el botón → Abre ventana de Google OAuth
4. Usuario autoriza el acceso
5. El CRM ahora puede:
   - ✅ Ver eventos del calendario
   - ✅ Crear nuevos eventos
   - ✅ Actualizar eventos existentes
   - ✅ Eliminar eventos

### Funcionalidades Implementadas

#### ✅ Ver Próximas Citas
- Muestra las próximas 10 citas de Google Calendar
- Ordenadas por fecha/hora
- Resalta las citas de hoy
- Muestra fecha, hora, descripción y ubicación

#### ✅ Crear Citas
- Formulario "Nueva Cita" crea evento en Google Calendar
- Se sincroniza automáticamente
- Aparece en Google Calendar y en el CRM

#### ✅ Calendario Embebido
- Muestra tu Google Calendar completo
- Sincronizado en tiempo real
- Colores de marca Cin Castañeda

---

## 🎨 Diseño

### Componentes Actualizados

1. **CitasList** (`components/agenda/citas-list.tsx`)
   - Muestra eventos de Google Calendar
   - Botón "Conectar Google Calendar"
   - Loading states
   - Empty states
   - Diseño con colores de marca

2. **GoogleCalendarEmbed** (`components/agenda/google-calendar-embed.tsx`)
   - Iframe con tu calendario
   - Header con gradiente
   - Colores personalizados

3. **Página Agenda** (`app/(dashboard)/agenda/page.tsx`)
   - Layout: Calendario (2/3) + Lista de citas (1/3)
   - Botón "Nueva Cita"
   - Integración completa

---

## 🔒 Seguridad

### Variables de Entorno

- ✅ `NEXT_PUBLIC_GOOGLE_CLIENT_ID` - Seguro para el cliente
- ✅ `NEXT_PUBLIC_GOOGLE_API_KEY` - Seguro para el cliente (con restricciones)
- ✅ OAuth 2.0 - Autenticación segura
- ✅ Ámbitos limitados - Solo acceso a calendario

### Restricciones Recomendadas

1. **API Key**:
   - Restringir a Google Calendar API
   - Restringir a dominios específicos

2. **OAuth Client**:
   - Solo dominios autorizados
   - Usuarios de prueba limitados (hasta publicar)

---

## 🧪 Probar la Integración

### 1. Verificar Configuración

```bash
# Verifica que las variables estén configuradas
cat .env.local | grep GOOGLE
```

### 2. Abrir Agenda

```
http://localhost:3000/agenda
```

### 3. Conectar Google Calendar

1. Click en "Conectar Google Calendar"
2. Selecciona tu cuenta Google
3. Autoriza el acceso
4. Deberías ver tus próximas citas

### 4. Crear una Cita

1. Click en "Nueva Cita"
2. Llena el formulario
3. Guarda
4. Verifica que aparezca en:
   - Lista de próximas citas
   - Google Calendar embebido
   - Tu Google Calendar real

---

## 🐛 Solución de Problemas

### Error: "No se pudo inicializar Google Calendar"

**Causa**: Variables de entorno no configuradas o incorrectas

**Solución**:
1. Verifica que `.env.local` existe
2. Verifica que las variables tienen valores correctos
3. Reinicia el servidor

### Error: "Error al iniciar sesión"

**Causa**: Dominio no autorizado

**Solución**:
1. Ve a Google Cloud Console → Credenciales
2. Edita el ID de cliente OAuth
3. Agrega `http://localhost:3000` a orígenes autorizados
4. Guarda y espera 5 minutos

### No aparecen eventos

**Causa**: No hay eventos futuros o no está autenticado

**Solución**:
1. Verifica que estás autenticado (botón "Conectar" no debe aparecer)
2. Crea un evento de prueba en Google Calendar
3. Recarga la página

### Calendario embebido no carga

**Causa**: Email incorrecto o calendario privado

**Solución**:
1. Verifica el email en `google-calendar-embed.tsx`
2. Asegúrate que el calendario sea público o compartido

---

## 📱 Funcionalidades Futuras

### Próximas Mejoras

- [ ] Editar eventos desde el CRM
- [ ] Eliminar eventos
- [ ] Notificaciones push
- [ ] Sincronización bidireccional con tabla `citas`
- [ ] Múltiples calendarios
- [ ] Vista semanal/diaria
- [ ] Recordatorios personalizados

---

## 📚 Recursos

- [Google Calendar API Docs](https://developers.google.com/calendar/api/guides/overview)
- [OAuth 2.0 Guide](https://developers.google.com/identity/protocols/oauth2)
- [Google API JavaScript Client](https://github.com/google/google-api-javascript-client)

---

**Proyecto**: CRM Cin Castañeda, Legacy & Wealth  
**Versión**: 6.0 - Google Calendar Integration  
**Última actualización**: Octubre 2025

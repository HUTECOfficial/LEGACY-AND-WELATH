# 🚀 CRM Moderno - Glassmorphism Edition

Un sistema CRM ultra moderno con efectos de **Glassmorphism**, **Liquid Glass** estilo Apple, y **Neumorfismo**.

![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.9-38bdf8)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![React](https://img.shields.io/badge/React-19-61dafb)

---

## ✨ Características de Diseño

### 🎨 Glassmorphism & Liquid Glass
- **Efecto de vidrio esmerilado** con `backdrop-filter: blur()`
- **Liquid Glass** inspirado en el diseño de Apple
- **Transparencias dinámicas** con gradientes suaves
- **Bordes translúcidos** para profundidad visual

### 🌊 Neumorfismo
- **Sombras soft UI** con elevación y profundidad
- **Efectos inset** para elementos interactivos
- **Gradientes sutiles** para textura

### 🎭 Efectos Visuales
- **Partículas flotantes** animadas en el fondo
- **Gradientes ambient** con animación pulse
- **Transiciones suaves** en todos los componentes
- **Hover effects** con escalado y sombras

### 🎯 Componentes Mejorados
- ✅ **Cards** - Frosted glass con hover elevation
- ✅ **Buttons** - Gradientes y efectos glass/neomorph
- ✅ **Inputs** - Glass con focus animations
- ✅ **Dialogs** - Liquid glass con backdrop blur
- ✅ **Select** - Glassmorphism dropdown
- ✅ **Badges** - Gradientes y pill shape
- ✅ **Sidebar** - Glass strong con liquid active states
- ✅ **Header** - Liquid glass con backdrop blur

---

## 🚀 Inicio Rápido

### Instalación
```bash
npm install
```

### Desarrollo
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build
```bash
npm run build
npm start
```

---

## 📁 Estructura del Proyecto

```
crm-moderno/
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx          # Layout con glassmorphism
│   │   └── page.tsx             # Dashboard principal
│   ├── layout.tsx
│   └── globals.css              # Estilos globales con efectos
├── components/
│   ├── ui/
│   │   ├── card.tsx             # Frosted card
│   │   ├── button.tsx           # Buttons con gradientes
│   │   ├── input.tsx            # Glass inputs
│   │   ├── dialog.tsx           # Liquid glass dialogs
│   │   ├── badge.tsx            # Gradient badges
│   │   ├── floating-particles.tsx # Partículas animadas
│   │   └── ...
│   ├── dashboard/
│   │   ├── stats-cards.tsx      # Cards con gradientes
│   │   └── ...
│   └── app-sidebar.tsx          # Sidebar glassmorphism
├── styles/
│   └── globals.css              # Sistema de diseño completo
└── DESIGN_SYSTEM.md             # Documentación del diseño
```

---

## 🎨 Sistema de Diseño

### Clases CSS Personalizadas

#### Glassmorphism
```css
.glass                  /* Efecto glass básico */
.glass-strong          /* Glass más pronunciado */
.glass-hover           /* Glass con hover effect */
.liquid-glass          /* Liquid glass estilo Apple */
.frosted-card          /* Card con glass optimizado */
```

#### Neumorfismo
```css
.neomorph              /* Neumorfismo elevado */
.neomorph-inset        /* Neumorfismo hundido */
```

#### Gradientes
```css
.liquid-gradient       /* Gradiente animado */
```

### Paleta de Colores

#### Modo Claro
- **Primary**: `oklch(0.55 0.25 250)` - Azul vibrante
- **Accent**: `oklch(0.65 0.22 280)` - Púrpura
- **Background**: Gradiente suave azul/púrpura

#### Modo Oscuro
- **Primary**: `oklch(0.65 0.25 260)` - Azul brillante
- **Accent**: `oklch(0.55 0.22 280)` - Púrpura
- **Background**: Gradiente oscuro profundo

---

## 🧩 Uso de Componentes

### Button con Glassmorphism
```tsx
import { Button } from "@/components/ui/button"

<Button variant="glass">Liquid Glass</Button>
<Button variant="default">Gradiente</Button>
<Button variant="secondary">Neumórfico</Button>
```

### Card con Frosted Effect
```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

<Card className="group">
  <CardHeader>
    <CardTitle>Título</CardTitle>
  </CardHeader>
  <CardContent>
    Contenido con efecto frosted glass
  </CardContent>
</Card>
```

### Badge con Gradientes
```tsx
import { Badge } from "@/components/ui/badge"

<Badge variant="success">Activo</Badge>
<Badge variant="warning">Pendiente</Badge>
<Badge variant="secondary">Glass</Badge>
```

### Partículas Flotantes
```tsx
import { FloatingParticles } from "@/components/ui/floating-particles"

<FloatingParticles />
```

---

## 🎯 Características del CRM

### 📊 Dashboard
- Estadísticas en tiempo real con cards glassmorphism
- Gráficos de ingresos y tipos de pólizas
- Actividad reciente y renovaciones próximas

### 👥 Gestión de Clientes
- Lista de clientes con búsqueda y filtros
- Formularios con efectos glass
- Gestión de pólizas por cliente

### 📅 Agenda
- Vista de calendario
- Gestión de citas
- Recordatorios

### 📈 Prospección
- Kanban board para prospectos
- Estadísticas de funnel
- Seguimiento de leads

### 💰 Cobranza
- Tabla de cobranza
- Top clientes
- Gráficos de utilidad

### 🔔 Vigencias
- Alertas de renovación
- Notificaciones automáticas

### 📄 Reportes
- Reportes personalizados
- Exportación de datos

---

## 🛠️ Tecnologías

- **Framework**: Next.js 15.2.4 (App Router)
- **UI**: React 19
- **Styling**: TailwindCSS 4.1.9
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts
- **TypeScript**: 5.x
- **Animations**: Framer Motion (via Tailwind)

---

## 🎨 Efectos Especiales

### Backdrop Blur
Todos los elementos glass usan `backdrop-filter: blur()` para el efecto de vidrio esmerilado.

### Gradientes Animados
Los gradientes de fondo usan animación `liquidFlow` para movimiento fluido.

### Partículas Canvas
Sistema de partículas con Canvas API para efectos ambient.

### Hover Transformations
- `scale-[1.02]` para elevación sutil
- `shadow-xl` para profundidad
- `duration-300` para transiciones suaves

---

## 📱 Responsive Design

- **Desktop**: Efectos completos con blur y sombras
- **Tablet**: Blur reducido para performance
- **Mobile**: Efectos optimizados

---

## ⚡ Performance

- **Lazy Loading**: Componentes cargados bajo demanda
- **Optimized Blur**: Blur ajustado por dispositivo
- **Canvas Optimization**: Máximo 50 partículas
- **CSS Variables**: Colores dinámicos sin re-render

---

## 📚 Documentación Adicional

- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) - Sistema de diseño completo
- [Next.js Docs](https://nextjs.org/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Docs](https://ui.shadcn.com)

---

## 🤝 Contribuir

Este proyecto usa un sistema de diseño moderno. Al contribuir:

1. Mantén la consistencia con glassmorphism
2. Usa las clases CSS personalizadas
3. Sigue la paleta de colores establecida
4. Prueba en modo claro y oscuro

---

## 📄 Licencia

MIT License

---

## 🎉 Créditos

Diseñado con ❤️ usando:
- Glassmorphism design principles
- Apple's Liquid Glass inspiration
- Neumorphism soft UI
- Modern web standards

---

**Versión**: 2.0.0 - Glassmorphism Edition  
**Última actualización**: 2025

🌟 **¡Disfruta del CRM más moderno y elegante!** 🌟

# 🎨 Sistema de Diseño - CRM Moderno
## Cin Castañeda, Legacy & Wealth

Este CRM implementa la identidad de marca de **Cin Castañeda, Legacy & Wealth** con un sistema de diseño profesional, elegante y minimalista que transmite autoridad, confianza y exclusividad.

---

## 🎨 Identidad de Marca

### Paleta de Colores

#### Colores Principales
- **🔹 Azul Marino Claro** `#3A5A98` - Autoridad, confianza y seguridad
  - Uso: Fondos principales, encabezados, sidebar
- **🔸 Dorado** `#D4AF37` - Lujo, éxito y exclusividad
  - Uso: Acentos, títulos importantes, llamados a la acción destacados
- **🔸 Verde Esmeralda** `#2ECC71` - Crecimiento financiero y abundancia
  - Uso: Llamados a la acción, indicadores de éxito, métricas positivas
- **⚪ Blanco/Gris Claro** `#F5F5F5` - Minimalismo, claridad y profesionalismo
  - Uso: Fondos, cards, espacios en blanco

#### Reglas de Uso
- **Fondo**: Azul Marino o Blanco/Gris Claro
- **Encabezados y títulos**: Dorado para resaltar autoridad
- **Llamados a la acción**: Verde Esmeralda para generar acción
- **Privilegiar el uso de colores sobre elementos gráficos**

### Tipografía

#### Fuentes
- **Principal (Elegante y Profesional)**: Playfair Display
  - Uso: Encabezados, títulos principales, elementos de marca
  - Clase CSS: `font-serif`
- **Secundaria (Moderna y Legible)**: Montserrat
  - Uso: Textos, contenido, navegación
  - Clase CSS: `font-sans`

#### Combinaciones Recomendadas
```tsx
// Título principal con Playfair Display
<h1 className="font-serif text-4xl font-bold text-primary">
  Legacy & Wealth
</h1>

// Contenido con Montserrat
<p className="font-sans text-base text-foreground">
  Gestión patrimonial de excelencia
</p>
```

### Imaginería y Elementos Visuales

#### Fotografías
✅ Personas exitosas en ambiente de lujo pero accesible
✅ Ejecutivos, empresarios, familias felices
✅ Elementos de crecimiento financiero (gráficos, inversiones)
✅ Tonos elegantes y minimalistas
❌ Evitar imágenes saturadas o de baja calidad

#### Íconos y Elementos Gráficos
✅ Escudos, llaves, árboles de abundancia
✅ Gráficos de inversión y flujos visuales simples
✅ Líneas doradas y detalles metálicos para acentos de lujo
⚠️ Usar pocos elementos gráficos, privilegiar el uso de colores

---

## 🌟 Características de Diseño

### 1. **Glassmorphism**
Efecto de vidrio esmerilado con transparencia y desenfoque.

#### Clases Disponibles:
- `.glass` - Efecto glassmorphism básico
- `.glass-strong` - Efecto glassmorphism más pronunciado
- `.glass-hover` - Efecto hover con elevación

```tsx
<div className="glass rounded-2xl p-6">
  Contenido con efecto glass
</div>
```

### 2. **Liquid Glass (Apple Style)**
Efecto de vidrio líquido inspirado en el diseño de Apple con mayor brillo y saturación.

#### Clases Disponibles:
- `.liquid-glass` - Efecto liquid glass principal

```tsx
<header className="liquid-glass">
  Header con efecto liquid glass
</header>
```

### 3. **Neumorfismo**
Diseño soft UI con sombras internas y externas que crean profundidad.

#### Clases Disponibles:
- `.neomorph` - Efecto neumórfico elevado
- `.neomorph-inset` - Efecto neumórfico hundido

```tsx
<button className="neomorph px-6 py-3 rounded-xl">
  Botón neumórfico
</button>
```

### 4. **Frosted Card**
Cards con efecto de vidrio esmerilado optimizado.

```tsx
<Card className="frosted-card">
  <CardContent>Contenido</CardContent>
</Card>
```

### 5. **Liquid Gradient**
Gradientes animados con movimiento fluido.

```tsx
<div className="liquid-gradient h-32 rounded-2xl">
  Fondo con gradiente animado
</div>
```

---

## 🎨 Variables CSS de Colores

### Modo Claro
- **Background**: `oklch(0.98 0 0)` - Blanco/Gris Claro #F5F5F5
- **Primary**: `oklch(0.45 0.12 250)` - Azul Marino Claro #3A5A98
- **Accent**: `oklch(0.75 0.15 85)` - Dorado #D4AF37
- **Success**: `oklch(0.65 0.18 145)` - Verde Esmeralda #2ECC71
- **Foreground**: Azul Marino Oscuro para texto

### Modo Oscuro
- **Background**: `oklch(0.20 0.05 250)` - Azul Marino Oscuro
- **Primary**: `oklch(0.55 0.14 250)` - Azul Marino Claro brillante
- **Accent**: `oklch(0.80 0.16 85)` - Dorado brillante
- **Success**: `oklch(0.70 0.20 145)` - Verde Esmeralda brillante
- **Foreground**: Blanco/Gris Claro

---

## 🧩 Componentes Mejorados

### Button
```tsx
// Variantes disponibles
<Button variant="default">Gradiente Primary</Button>
<Button variant="glass">Liquid Glass</Button>
<Button variant="outline">Glass con borde</Button>
<Button variant="secondary">Neumórfico</Button>
```

### Card
Automáticamente usa `.frosted-card` con hover effects.

### Input
Efecto glass con animaciones de focus y hover.

### Badge
```tsx
<Badge variant="default">Gradiente</Badge>
<Badge variant="secondary">Glass</Badge>
<Badge variant="success">Verde</Badge>
<Badge variant="warning">Naranja</Badge>
```

---

## ✨ Efectos Especiales

### Partículas Flotantes
Partículas animadas en el fondo para ambiente dinámico.

```tsx
import { FloatingParticles } from "@/components/ui/floating-particles"

<FloatingParticles />
```

### Ambient Gradients
Gradientes de fondo con animación pulse.

```tsx
<div className="absolute top-20 -right-20 w-96 h-96 rounded-full 
     bg-gradient-to-br from-primary/20 via-accent/20 to-transparent 
     blur-3xl animate-pulse" />
```

---

## 🎯 Mejores Prácticas

1. **Usar glassmorphism sobre fondos con gradientes** para mejor efecto visual
2. **Combinar `.glass-hover`** con cards para interactividad
3. **Neumorfismo** funciona mejor en superficies planas
4. **Liquid glass** ideal para headers y navegación
5. **Mantener jerarquía visual** con diferentes niveles de blur

---

## 🚀 Animaciones

Todas las transiciones usan:
- `duration-300` para cambios rápidos
- `cubic-bezier(0.4, 0, 0.2, 1)` para suavidad
- `scale-[1.02]` para hover effects sutiles
- `animate-pulse` para elementos ambient

---

## 📱 Responsive

Todos los efectos están optimizados para:
- Desktop (blur completo)
- Tablet (blur reducido)
- Mobile (blur mínimo para performance)

---

## 🎨 Variables CSS Personalizadas

```css
--glass-bg: oklch(1 0 0 / 0.4);
--glass-border: oklch(1 0 0 / 0.18);
--glass-shadow: 0 8px 32px 0 oklch(0.3 0 0 / 0.1);
--neomorph-light: oklch(1 0 0 / 0.8);
--neomorph-dark: oklch(0.85 0.01 250 / 0.5);
--liquid-gradient-1: oklch(0.7 0.25 250);
--liquid-gradient-2: oklch(0.65 0.22 280);
--liquid-gradient-3: oklch(0.6 0.2 310);
```

---

## 💡 Tips de Performance

1. Usar `backdrop-filter` con moderación
2. Limitar partículas a 50-100 elementos
3. Usar `will-change` solo cuando sea necesario
4. Preferir `transform` sobre `position` para animaciones

---

Creado con ❤️ usando Next.js 15, TailwindCSS 4, y shadcn/ui

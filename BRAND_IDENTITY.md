# 🏛️ Guía de Identidad de Marca
## Cin Castañeda, Legacy & Wealth

---

## 📋 Resumen Ejecutivo

Esta guía establece los lineamientos visuales y de diseño para **Cin Castañeda, Legacy & Wealth**, una marca que representa autoridad, confianza, lujo y crecimiento financiero. Todos los elementos de diseño deben reflejar profesionalismo, elegancia y exclusividad.

---

## 🎨 1. PALETA DE COLORES

### Colores Principales

#### 🔹 Azul Marino Claro
- **HEX**: `#3A5A98`
- **OKLCH**: `oklch(0.45 0.12 250)`
- **Significado**: Autoridad, confianza y seguridad
- **Uso Principal**: 
  - Fondos principales
  - Encabezados importantes
  - Sidebar y navegación
  - Elementos de marca corporativa

#### 🔸 Dorado
- **HEX**: `#D4AF37`
- **OKLCH**: `oklch(0.75 0.15 85)`
- **Significado**: Lujo, éxito y exclusividad
- **Uso Principal**:
  - Acentos y detalles premium
  - Títulos destacados
  - Elementos de llamada a la acción importantes
  - Bordes y líneas decorativas

#### 🔸 Verde Esmeralda
- **HEX**: `#2ECC71`
- **OKLCH**: `oklch(0.65 0.18 145)`
- **Significado**: Crecimiento financiero y abundancia
- **Uso Principal**:
  - Botones de acción (CTA)
  - Indicadores de éxito
  - Métricas positivas
  - Estados de confirmación

#### ⚪ Blanco/Gris Claro
- **HEX**: `#F5F5F5`
- **OKLCH**: `oklch(0.98 0 0)`
- **Significado**: Minimalismo, claridad y profesionalismo
- **Uso Principal**:
  - Fondos de página
  - Cards y contenedores
  - Espacios en blanco
  - Áreas de contenido

---

## 🎨 Reglas de Uso de Color

### ✅ Hacer
- Usar **Azul Marino** o **Blanco** como fondo principal
- Aplicar **Dorado** en encabezados y títulos para resaltar autoridad
- Utilizar **Verde Esmeralda** en llamados a la acción para generar conversión
- Mantener alto contraste entre texto y fondo
- Privilegiar el uso de colores sobre elementos gráficos complejos

### ❌ Evitar
- Mezclar más de 3 colores principales en una misma vista
- Usar colores saturados o neón
- Fondos con gradientes complejos que dificulten la lectura
- Exceso de elementos decorativos que compitan con el contenido

---

## ✍️ 2. TIPOGRAFÍA

### Fuente Principal: Playfair Display
**Categoría**: Serif elegante y profesional

#### Características
- Estilo clásico con toques modernos
- Alta legibilidad en tamaños grandes
- Transmite elegancia y autoridad

#### Uso Recomendado
```tsx
// Títulos principales (H1)
<h1 className="font-serif text-5xl font-bold text-primary">
  Legacy & Wealth
</h1>

// Subtítulos importantes (H2)
<h2 className="font-serif text-3xl font-semibold text-accent">
  Gestión Patrimonial
</h2>

// Encabezados de sección (H3)
<h3 className="font-serif text-2xl font-medium">
  Nuestros Servicios
</h3>
```

#### Pesos Disponibles
- **Regular (400)**: Subtítulos secundarios
- **Medium (500)**: Encabezados de sección
- **SemiBold (600)**: Subtítulos importantes
- **Bold (700)**: Títulos principales

---

### Fuente Secundaria: Montserrat
**Categoría**: Sans-serif moderna y legible

#### Características
- Excelente legibilidad en pantalla
- Versátil para textos largos
- Aspecto profesional y contemporáneo

#### Uso Recomendado
```tsx
// Párrafos y contenido
<p className="font-sans text-base text-foreground">
  Ofrecemos soluciones integrales de gestión patrimonial...
</p>

// Navegación
<nav className="font-sans text-sm font-medium">
  <a href="#">Inicio</a>
</nav>

// Botones
<button className="font-sans text-sm font-semibold">
  Contactar Ahora
</button>

// Etiquetas y metadata
<span className="font-sans text-xs text-muted-foreground">
  Actualizado hace 2 horas
</span>
```

#### Pesos Disponibles
- **Regular (400)**: Texto de cuerpo
- **Medium (500)**: Navegación y etiquetas
- **SemiBold (600)**: Botones y elementos destacados
- **Bold (700)**: Énfasis especial

---

### Jerarquía Tipográfica

| Elemento | Fuente | Tamaño | Peso | Color |
|----------|--------|--------|------|-------|
| H1 Principal | Playfair Display | 3rem (48px) | Bold (700) | Primary/Accent |
| H2 Sección | Playfair Display | 2rem (32px) | SemiBold (600) | Primary |
| H3 Subsección | Playfair Display | 1.5rem (24px) | Medium (500) | Foreground |
| Cuerpo | Montserrat | 1rem (16px) | Regular (400) | Foreground |
| Botones | Montserrat | 0.875rem (14px) | SemiBold (600) | Según variante |
| Etiquetas | Montserrat | 0.75rem (12px) | Medium (500) | Muted |

---

## 🖼️ 3. IMAGINERÍA Y ELEMENTOS VISUALES

### Fotografías

#### ✅ Estilo Recomendado
- **Personas exitosas** en ambientes de lujo pero accesibles
- **Ejecutivos y empresarios** en contextos profesionales
- **Familias felices** que transmitan seguridad y bienestar
- **Elementos financieros**: gráficos, inversiones, documentos elegantes
- **Tonos elegantes y minimalistas**: colores neutros, iluminación natural
- **Alta calidad**: imágenes nítidas, bien compuestas

#### ❌ Evitar
- Imágenes saturadas o con filtros excesivos
- Stock photos genéricas o clichés
- Fondos desordenados o distractores
- Baja resolución o pixeladas
- Tonos muy brillantes o artificiales

---

### Íconos y Elementos Gráficos

#### ✅ Símbolos Recomendados
- **Escudos**: protección, seguridad, confianza
- **Llaves**: acceso, exclusividad, soluciones
- **Árboles de abundancia**: crecimiento, legado, prosperidad
- **Gráficos de inversión**: líneas ascendentes, barras de progreso
- **Elementos arquitectónicos**: columnas, arcos (sutiles)

#### Estilo de Íconos
```tsx
// Usar lucide-react con colores de marca
import { Shield, Key, TrendingUp, Award } from 'lucide-react'

<Shield className="w-6 h-6 text-primary" />
<Key className="w-6 h-6 text-accent" />
<TrendingUp className="w-6 h-6 text-success" />
<Award className="w-6 h-6 text-accent" />
```

#### Detalles Decorativos
- **Líneas doradas**: separadores elegantes
- **Bordes sutiles**: marcos minimalistas
- **Sombras suaves**: profundidad sin exageración
- **Espacios en blanco**: respiración visual

#### ⚠️ Importante
**Usar pocos elementos gráficos y símbolos, privilegiar el uso de los colores**

---

## 🎯 4. APLICACIÓN EN COMPONENTES

### Botones

#### Botón Principal (CTA)
```tsx
<Button className="bg-success hover:bg-success/90 text-white font-sans font-semibold">
  Comenzar Ahora
</Button>
```

#### Botón Secundario
```tsx
<Button variant="outline" className="border-accent text-accent hover:bg-accent/10 font-sans">
  Más Información
</Button>
```

#### Botón Premium
```tsx
<Button className="bg-accent hover:bg-accent/90 text-primary font-sans font-semibold">
  Servicios Exclusivos
</Button>
```

---

### Cards

```tsx
<Card className="border-border bg-card hover:border-accent/50 transition-colors">
  <CardHeader>
    <CardTitle className="font-serif text-2xl text-primary">
      Gestión Patrimonial
    </CardTitle>
  </CardHeader>
  <CardContent className="font-sans text-foreground">
    Soluciones integrales para el crecimiento de tu patrimonio
  </CardContent>
</Card>
```

---

### Headers y Navegación

```tsx
<header className="bg-primary text-primary-foreground">
  <nav className="font-sans">
    <h1 className="font-serif text-3xl font-bold text-accent">
      Cin Castañeda
    </h1>
    <span className="font-sans text-sm">Legacy & Wealth</span>
  </nav>
</header>
```

---

### Badges y Etiquetas

```tsx
// Estado exitoso
<Badge className="bg-success text-success-foreground font-sans">
  Activo
</Badge>

// Destacado premium
<Badge className="bg-accent text-accent-foreground font-sans">
  Premium
</Badge>

// Información
<Badge variant="outline" className="border-primary text-primary font-sans">
  Nuevo
</Badge>
```

---

## 📐 5. ESPACIADO Y LAYOUT

### Principios de Diseño
- **Minimalismo**: menos es más
- **Claridad**: jerarquía visual clara
- **Respiración**: espacios en blanco generosos
- **Elegancia**: alineación precisa y consistente

### Espaciado Recomendado
```css
/* Espaciado entre secciones */
.section-spacing { padding: 4rem 0; }

/* Espaciado entre elementos */
.element-spacing { margin-bottom: 1.5rem; }

/* Espaciado interno de cards */
.card-padding { padding: 2rem; }

/* Márgenes laterales */
.container-margin { margin: 0 auto; max-width: 1280px; }
```

---

## 🎭 6. TONO Y VOZ DE MARCA

### Características
- **Profesional**: lenguaje técnico pero accesible
- **Confiable**: datos, hechos, testimonios
- **Exclusivo**: enfoque en calidad y personalización
- **Aspiracional**: enfoque en crecimiento y éxito

### Palabras Clave
- Legado
- Patrimonio
- Exclusividad
- Crecimiento
- Confianza
- Excelencia
- Prosperidad
- Seguridad

---

## ✅ Checklist de Implementación

### Antes de Publicar
- [ ] Colores de marca aplicados correctamente
- [ ] Fuentes Playfair Display y Montserrat cargadas
- [ ] Jerarquía tipográfica clara y consistente
- [ ] Imágenes de alta calidad y relevantes
- [ ] Íconos minimalistas y con propósito
- [ ] Espaciado generoso y respiración visual
- [ ] Contraste adecuado para accesibilidad
- [ ] Responsive en todos los dispositivos
- [ ] Carga rápida de recursos
- [ ] Consistencia en toda la aplicación

---

## 📞 Contacto

Para dudas sobre la implementación de esta guía de marca:
- Revisar `DESIGN_SYSTEM.md` para detalles técnicos
- Consultar `app/globals.css` para variables CSS
- Verificar `app/layout.tsx` para configuración de fuentes

---

**Última actualización**: Octubre 2025  
**Versión**: 1.0  
**Marca**: Cin Castañeda, Legacy & Wealth

# 🎨 Configuración del Logo - Cin Castañeda

## 📋 Instrucciones para Agregar el Logo

### Paso 1: Guardar la Imagen del Logo

Necesitas guardar la imagen del logo en la carpeta `public` del proyecto:

1. Guarda la imagen del logo (el árbol dorado con el texto) como:
   ```
   /Users/mac/Downloads/crm-moderno/public/cin-castaneda-logo.png
   ```

2. Asegúrate de que el archivo tenga exactamente ese nombre: `cin-castaneda-logo.png`

### Paso 2: Verificar la Implementación

Una vez guardada la imagen, el logo ya está integrado en:

#### ✅ Sidebar (Menú Lateral)
- El logo aparece en el header del sidebar
- Muestra el ícono del árbol dorado
- Incluye el texto "CIN CASTAÑEDA" y "LEGACY & WEALTH"
- Ubicación: `components/app-sidebar.tsx`

#### ✅ Página de Demostración
- El logo se muestra en la página `/brand-demo`
- Ubicación: `components/brand-showcase.tsx`

### Paso 3: Probar el Logo

1. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

2. Abre el navegador en:
   ```
   http://localhost:3000
   ```

3. Verifica que el logo aparezca en:
   - El sidebar izquierdo (menú de navegación)
   - La página de demostración: `http://localhost:3000/brand-demo`

---

## 🎨 Componente de Logo

Se ha creado un componente reutilizable: `components/brand-logo.tsx`

### Variantes Disponibles

#### 1. Logo Completo (Icono + Texto debajo)
```tsx
import { BrandLogo } from "@/components/brand-logo"

<BrandLogo variant="full" size="lg" />
```

#### 2. Solo Ícono (Árbol)
```tsx
<BrandLogo variant="icon" size="md" />
```

#### 3. Solo Texto
```tsx
<BrandLogo variant="text" size="md" showTagline={true} />
```

#### 4. Logo Horizontal (Icono + Texto al lado)
```tsx
import { BrandLogoHorizontal } from "@/components/brand-logo"

<BrandLogoHorizontal size="md" showTagline={true} />
```

### Tamaños Disponibles

- `size="sm"` - Pequeño (32px icono)
- `size="md"` - Mediano (48px icono) - **Por defecto**
- `size="lg"` - Grande (64px icono)
- `size="xl"` - Extra grande (96px icono)

---

## 📁 Estructura de Archivos

```
crm-moderno/
├── public/
│   └── cin-castaneda-logo.png  ← AGREGAR AQUÍ
├── components/
│   ├── brand-logo.tsx          ← Componente del logo
│   ├── brand-showcase.tsx      ← Demostración (actualizado)
│   └── app-sidebar.tsx         ← Sidebar (actualizado)
└── app/
    └── brand-demo/
        └── page.tsx            ← Página de demo
```

---

## 🎯 Ejemplos de Uso

### En un Header
```tsx
import { BrandLogoHorizontal } from "@/components/brand-logo"

<header className="bg-primary p-4">
  <BrandLogoHorizontal size="lg" />
</header>
```

### En una Card
```tsx
import { BrandLogo } from "@/components/brand-logo"

<Card>
  <CardHeader>
    <BrandLogo variant="icon" size="sm" />
    <CardTitle>Título</CardTitle>
  </CardHeader>
</Card>
```

### Como Link
```tsx
import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"

<Link href="/">
  <BrandLogo variant="icon" size="md" className="hover:scale-105 transition-transform" />
</Link>
```

---

## 🎨 Personalización

### Cambiar Colores del Texto
El texto usa las clases de Tailwind con los colores de marca:

```tsx
// Texto dorado (por defecto)
<h1 className="font-serif font-bold text-accent">
  CIN CASTAÑEDA
</h1>

// Texto azul marino
<h1 className="font-serif font-bold text-primary">
  CIN CASTAÑEDA
</h1>
```

### Agregar Animaciones
```tsx
<BrandLogo 
  variant="icon" 
  size="md" 
  className="hover:scale-110 hover:rotate-3 transition-all duration-300"
/>
```

---

## ⚠️ Importante

1. **Nombre del archivo**: Debe ser exactamente `cin-castaneda-logo.png`
2. **Ubicación**: Debe estar en la carpeta `public/`
3. **Formato**: Se recomienda PNG con fondo transparente
4. **Calidad**: Usar imagen de alta resolución para mejor visualización

---

## 🔧 Solución de Problemas

### El logo no aparece
1. Verifica que el archivo esté en `public/cin-castaneda-logo.png`
2. Reinicia el servidor de desarrollo (`npm run dev`)
3. Limpia el caché del navegador (Cmd+Shift+R en Mac)

### El logo se ve pixelado
1. Usa una imagen de mayor resolución
2. Asegúrate de que sea PNG con buena calidad

### El logo no tiene el tamaño correcto
1. Ajusta el prop `size` del componente
2. Usa `className` para personalizar el tamaño:
   ```tsx
   <BrandLogo variant="icon" className="w-20 h-20" />
   ```

---

## 📞 Referencia Rápida

| Prop | Tipo | Valores | Por Defecto |
|------|------|---------|-------------|
| `variant` | string | "full", "icon", "text" | "full" |
| `size` | string | "sm", "md", "lg", "xl" | "md" |
| `showTagline` | boolean | true, false | true |
| `className` | string | Clases de Tailwind | - |

---

**Última actualización**: Octubre 2025  
**Versión**: 1.0  
**Marca**: Cin Castañeda, Legacy & Wealth

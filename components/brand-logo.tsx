/**
 * Cin Castañeda Brand Logo Component
 * Logo con árbol de abundancia dorado
 */

import Image from "next/image"
import { cn } from "@/lib/utils"

interface BrandLogoProps {
  variant?: "full" | "icon" | "text"
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
  showTagline?: boolean
}

const sizeMap = {
  sm: { icon: 32, full: 120, text: 80 },
  md: { icon: 48, full: 180, text: 120 },
  lg: { icon: 64, full: 240, text: 160 },
  xl: { icon: 96, full: 320, text: 200 },
}

export function BrandLogo({ 
  variant = "full", 
  size = "md",
  className,
  showTagline = true 
}: BrandLogoProps) {
  
  const dimensions = sizeMap[size]
  
  // Logo solo icono (árbol)
  if (variant === "icon") {
    return (
      <div className={cn("flex items-center justify-center", className)}>
        <Image
          src="/cin-castaneda-logo.png"
          alt="Cin Castañeda Logo"
          width={dimensions.icon}
          height={dimensions.icon}
          className="object-contain"
          priority
        />
      </div>
    )
  }
  
  // Logo solo texto
  if (variant === "text") {
    return (
      <div className={cn("flex flex-col items-center", className)}>
        <h1 className="font-serif font-bold text-accent leading-tight">
          CIN CASTAÑEDA
        </h1>
        {showTagline && (
          <p className="font-serif text-accent/80 text-sm tracking-wider">
            LEGACY & WEALTH
          </p>
        )}
      </div>
    )
  }
  
  // Logo completo (icono + texto)
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <Image
        src="/cin-castaneda-logo.png"
        alt="Cin Castañeda - Legacy & Wealth"
        width={dimensions.full}
        height={dimensions.full}
        className="object-contain"
        priority
      />
    </div>
  )
}

// Componente para el logo horizontal (icono + texto al lado)
export function BrandLogoHorizontal({ 
  size = "md",
  className,
  showTagline = true 
}: Omit<BrandLogoProps, "variant">) {
  
  const iconSize = sizeMap[size].icon
  
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Image
        src="/cin-castaneda-logo.png"
        alt="Cin Castañeda Logo"
        width={iconSize}
        height={iconSize}
        className="object-contain"
        priority
      />
      <div className="flex flex-col">
        <h1 className={cn(
          "font-serif font-bold text-accent leading-tight",
          size === "sm" && "text-lg",
          size === "md" && "text-2xl",
          size === "lg" && "text-3xl",
          size === "xl" && "text-4xl"
        )}>
          CIN CASTAÑEDA
        </h1>
        {showTagline && (
          <p className={cn(
            "font-serif text-accent/80 tracking-wider",
            size === "sm" && "text-xs",
            size === "md" && "text-sm",
            size === "lg" && "text-base",
            size === "xl" && "text-lg"
          )}>
            LEGACY & WEALTH
          </p>
        )}
      </div>
    </div>
  )
}

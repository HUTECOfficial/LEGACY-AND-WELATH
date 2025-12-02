/**
 * Brand Showcase Component
 * Demonstración de la identidad de marca Cin Castañeda, Legacy & Wealth
 */

import { Shield, TrendingUp, Award, Key } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BrandLogo } from "@/components/brand-logo"

export function BrandShowcase() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Hero Section */}
        <section className="text-center space-y-6 py-12">
          <BrandLogo variant="full" size="lg" className="mb-8" />
          <h1 className="font-serif text-6xl font-bold text-primary">
            Cin Castañeda
          </h1>
          <p className="font-serif text-2xl text-accent">
            Legacy & Wealth
          </p>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            Gestión patrimonial de excelencia para familias y empresarios que buscan
            construir un legado duradero
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button className="bg-success hover:bg-success/90 text-white font-sans font-semibold">
              Comenzar Ahora
            </Button>
            <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 font-sans">
              Más Información
            </Button>
          </div>
        </section>

        {/* Color Palette */}
        <section className="space-y-6">
          <h2 className="font-serif text-4xl font-semibold text-primary">
            Paleta de Colores
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="w-full h-32 bg-primary rounded-lg mb-4"></div>
                <h3 className="font-serif text-xl font-medium text-primary">Azul Marino</h3>
                <p className="font-sans text-sm text-muted-foreground">#3A5A98</p>
                <p className="font-sans text-xs mt-2">Autoridad y confianza</p>
              </CardContent>
            </Card>
            
            <Card className="border-accent/20">
              <CardContent className="p-6">
                <div className="w-full h-32 bg-accent rounded-lg mb-4"></div>
                <h3 className="font-serif text-xl font-medium text-accent">Dorado</h3>
                <p className="font-sans text-sm text-muted-foreground">#D4AF37</p>
                <p className="font-sans text-xs mt-2">Lujo y exclusividad</p>
              </CardContent>
            </Card>
            
            <Card className="border-success/20">
              <CardContent className="p-6">
                <div className="w-full h-32 bg-success rounded-lg mb-4"></div>
                <h3 className="font-serif text-xl font-medium text-success">Verde Esmeralda</h3>
                <p className="font-sans text-sm text-muted-foreground">#2ECC71</p>
                <p className="font-sans text-xs mt-2">Crecimiento financiero</p>
              </CardContent>
            </Card>
            
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="w-full h-32 bg-muted rounded-lg mb-4"></div>
                <h3 className="font-serif text-xl font-medium">Gris Claro</h3>
                <p className="font-sans text-sm text-muted-foreground">#F5F5F5</p>
                <p className="font-sans text-xs mt-2">Minimalismo y claridad</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-6">
          <h2 className="font-serif text-4xl font-semibold text-primary">
            Tipografía
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Playfair Display</CardTitle>
                <CardDescription className="font-sans">Fuente principal - Elegante y profesional</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-serif text-5xl font-bold text-primary">Aa</p>
                  <p className="font-sans text-sm text-muted-foreground mt-2">
                    Para títulos, encabezados y elementos de marca
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="font-serif text-3xl font-bold">Bold - Títulos</p>
                  <p className="font-serif text-2xl font-semibold">SemiBold - Subtítulos</p>
                  <p className="font-serif text-xl font-medium">Medium - Secciones</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Montserrat</CardTitle>
                <CardDescription className="font-sans">Fuente secundaria - Moderna y legible</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-sans text-5xl font-bold text-primary">Aa</p>
                  <p className="font-sans text-sm text-muted-foreground mt-2">
                    Para contenido, navegación y textos generales
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="font-sans text-xl font-bold">Bold - Énfasis</p>
                  <p className="font-sans text-lg font-semibold">SemiBold - Botones</p>
                  <p className="font-sans text-base font-medium">Medium - Navegación</p>
                  <p className="font-sans text-base">Regular - Cuerpo</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Icons & Elements */}
        <section className="space-y-6">
          <h2 className="font-serif text-4xl font-semibold text-primary">
            Íconos y Elementos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-medium">Protección</h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Seguridad y confianza
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                  <Key className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-medium">Exclusividad</h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Acceso premium
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 mx-auto bg-success/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-success" />
                </div>
                <h3 className="font-serif text-lg font-medium">Crecimiento</h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Inversión inteligente
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 mx-auto bg-accent/10 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-serif text-lg font-medium">Excelencia</h3>
                <p className="font-sans text-sm text-muted-foreground">
                  Calidad superior
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Buttons & Badges */}
        <section className="space-y-6">
          <h2 className="font-serif text-4xl font-semibold text-primary">
            Componentes
          </h2>
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Botones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <p className="font-sans text-sm font-medium text-muted-foreground">Botones de Acción</p>
                <div className="flex flex-wrap gap-3">
                  <Button className="bg-success hover:bg-success/90 text-white font-sans font-semibold">
                    Llamado a la Acción
                  </Button>
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-sans">
                    Botón Principal
                  </Button>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-sans font-semibold">
                    Premium
                  </Button>
                </div>
              </div>
              
              <div className="space-y-3">
                <p className="font-sans text-sm font-medium text-muted-foreground">Botones Secundarios</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 font-sans">
                    Outline Primary
                  </Button>
                  <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 font-sans">
                    Outline Accent
                  </Button>
                  <Button variant="ghost" className="text-primary hover:bg-primary/10 font-sans">
                    Ghost
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Badges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-success text-success-foreground font-sans">Activo</Badge>
                <Badge className="bg-accent text-accent-foreground font-sans">Premium</Badge>
                <Badge className="bg-primary text-primary-foreground font-sans">Nuevo</Badge>
                <Badge variant="outline" className="border-success text-success font-sans">Verificado</Badge>
                <Badge variant="outline" className="border-accent text-accent font-sans">Exclusivo</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Example Card Layout */}
        <section className="space-y-6">
          <h2 className="font-serif text-4xl font-semibold text-primary">
            Ejemplo de Aplicación
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-serif text-2xl text-primary">
                  Gestión Patrimonial
                </CardTitle>
                <CardDescription className="font-sans">
                  Protección y crecimiento de tu patrimonio
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-sans text-foreground">
                  Estrategias personalizadas para maximizar el valor de tus activos
                  y asegurar un legado duradero.
                </p>
                <Button className="w-full bg-success hover:bg-success/90 text-white font-sans font-semibold">
                  Conocer Más
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-border hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="font-serif text-2xl text-primary">
                  Inversiones Exclusivas
                </CardTitle>
                <CardDescription className="font-sans">
                  Oportunidades de alto valor
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-sans text-foreground">
                  Acceso a inversiones premium diseñadas para clientes que buscan
                  rentabilidad superior.
                </p>
                <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-sans font-semibold">
                  Ver Opciones
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-border hover:border-accent/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-success" />
                </div>
                <CardTitle className="font-serif text-2xl text-primary">
                  Asesoría Personalizada
                </CardTitle>
                <CardDescription className="font-sans">
                  Expertos a tu servicio
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="font-sans text-foreground">
                  Acompañamiento continuo de especialistas en gestión patrimonial
                  y planificación financiera.
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans">
                  Agendar Cita
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

      </div>
    </div>
  )
}

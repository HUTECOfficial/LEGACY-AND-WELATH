import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function AlertasAutomaticas() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Configuración de Alertas</CardTitle>
        <CardDescription>Configura notificaciones automáticas para renovaciones</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="alerta-7">Alerta 7 días antes</Label>
            <p className="text-sm text-muted-foreground">Notificación urgente de vencimiento</p>
          </div>
          <Switch id="alerta-7" defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="alerta-30">Alerta 30 días antes</Label>
            <p className="text-sm text-muted-foreground">Recordatorio de renovación próxima</p>
          </div>
          <Switch id="alerta-30" defaultChecked />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label htmlFor="alerta-60">Alerta 60 días antes</Label>
            <p className="text-sm text-muted-foreground">Planificación de renovación</p>
          </div>
          <Switch id="alerta-60" defaultChecked />
        </div>

        <div className="space-y-2 pt-4 border-t">
          <Label htmlFor="email-alertas">Email para alertas</Label>
          <div className="flex gap-2">
            <Input id="email-alertas" type="email" placeholder="admin@crm.com" defaultValue="admin@crm.com" />
            <Button variant="outline">Guardar</Button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="space-y-0.5">
            <Label htmlFor="auto-citas">Crear citas automáticas</Label>
            <p className="text-sm text-muted-foreground">Agendar reuniones de renovación</p>
          </div>
          <Switch id="auto-citas" />
        </div>
      </CardContent>
    </Card>
  )
}

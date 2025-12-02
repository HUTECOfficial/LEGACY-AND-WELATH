"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CalendarEmbed() {
  // Email del calendario (decodificado de Y2luLmNhc3RhbmVkYUBnbWFpbC5jb20)
  const calendarEmail = 'cin.castaneda@gmail.com'
  
  // URL del calendario embebido con colores de la marca
  // Color primario: #3A5A98 (Azul Marino)
  const embedUrl = `https://calendar.google.com/calendar/embed?src=${encodeURIComponent(calendarEmail)}&ctz=America%2FMexico_City&mode=MONTH&showTitle=0&showNav=1&showDate=1&showPrint=0&showTabs=1&showCalendars=0&showTz=0&bgcolor=%23ffffff&color=%233A5A98`

  const openInGoogleCalendar = () => {
    window.open(`https://calendar.google.com/calendar/u/0/r?cid=${encodeURIComponent(calendarEmail)}`, '_blank')
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="font-serif text-xl flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Calendario
          </CardTitle>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={openInGoogleCalendar}
            className="text-xs"
          >
            <ExternalLink className="h-3 w-3 mr-1" />
            Abrir en Google
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-2 pt-0">
        <iframe
          src={embedUrl}
          className="w-full border-0 rounded-lg"
          style={{ minHeight: '550px' }}
          title="Calendario de Agenda"
          frameBorder="0"
          scrolling="no"
        />
      </CardContent>
    </Card>
  )
}

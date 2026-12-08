// Funciones para mostrar fechas
function dayDifference(date) {
  const now = new Date()
  const messageDay = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return Math.floor((today - messageDay) / (1000 * 60 * 60 * 24))
}

export function formatHour(dateString) {
  return new Date(dateString).toLocaleTimeString("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function formatMessageDate(dateString) {
  const date = new Date(dateString)
  const difference = dayDifference(date)

  // Si es hoy, mostramos la hora
  if (difference === 0) return formatHour(dateString)

  // Si fue ayer
  if (difference === 1) return "Ayer"

  // Si fue durante esta semana
  if (difference > 1 && difference < 7) {
    return date.toLocaleDateString("es-AR", { weekday: "long" })
  }

  // Si es más antiguo
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })
}

// Para el encabezado del chat: "últ. vez hoy a las 17:30"
export function formatLastConnection(dateString) {
  const date = new Date(dateString)
  const difference = dayDifference(date)
  const hour = formatHour(dateString)

  if (difference === 0) return `últ. vez hoy a las ${hour}`
  if (difference === 1) return `últ. vez ayer a las ${hour}`
  return `últ. vez el ${date.toLocaleDateString("es-AR")} a las ${hour}`
}

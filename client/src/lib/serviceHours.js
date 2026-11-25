export const SERVICE_WINDOWS = [
  { id: 'morning', label: 'Morning Tiffin', start: 390, end: 660, hours: '6:30 AM–11:00 AM' },
  { id: 'afternoon', label: 'Afternoon Feast', start: 720, end: 930, hours: '12:00 PM–3:30 PM' },
  { id: 'dinner', label: 'Night Tiffin', start: 1140, end: 1350, hours: '7:00 PM–10:30 PM' },
]

function getChennaiMinutes(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const hour = Number(parts.find((part) => part.type === 'hour')?.value)
  const minute = Number(parts.find((part) => part.type === 'minute')?.value)
  return hour * 60 + minute
}

export function getCurrentServiceCategory(date = new Date()) {
  const minute = getChennaiMinutes(date)
  return SERVICE_WINDOWS.find((window) => minute >= window.start && minute < window.end)?.id || null
}

export function getNextServiceCategory(date = new Date()) {
  const minute = getChennaiMinutes(date)
  return SERVICE_WINDOWS.find((window) => window.start > minute)?.id || SERVICE_WINDOWS[0].id
}

export function getServiceWindow(category) {
  return SERVICE_WINDOWS.find((window) => window.id === category)
}

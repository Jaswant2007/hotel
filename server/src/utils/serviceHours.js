const SERVICE_WINDOWS = [
  { id: 'morning', start: 390, end: 660 },
  { id: 'afternoon', start: 720, end: 930 },
  { id: 'dinner', start: 1140, end: 1350 },
]

export function getCurrentServiceCategory(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const hour = Number(parts.find((part) => part.type === 'hour')?.value)
  const minute = Number(parts.find((part) => part.type === 'minute')?.value)
  const currentMinute = hour * 60 + minute
  return SERVICE_WINDOWS.find((window) => currentMinute >= window.start && currentMinute < window.end)?.id || null
}

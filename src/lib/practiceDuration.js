/** Empty fields mean zero; total duration remains between one second and one hour. */
export function practiceDurationSeconds(minutes, seconds) {
  const parts = [minutes, seconds].map(value => String(value).trim())
  if (parts.some(value => value !== '' && !/^\d+$/.test(value))) return null
  const [mins, secs] = parts.map(Number)
  const total = mins * 60 + secs
  return mins <= 60 && secs <= 59 && total >= 1 && total <= 3600 ? total : null
}

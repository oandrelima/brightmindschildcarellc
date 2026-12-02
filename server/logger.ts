const SENSITIVE_KEY_PATTERN =
  /(secret|token|password|authorization|cookie|email|phone|dob|birth|ssn|card|cvv|address)/i

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 3) return '[truncated]'
  if (value === null || value === undefined) return value
  if (typeof value === 'string') {
    if (value.length > 240) return `${value.slice(0, 240)}...`
    return value
  }
  if (typeof value !== 'object') return value
  if (Array.isArray(value)) {
    return value.slice(0, 10).map((item) => sanitizeValue(item, depth + 1))
  }

  const sanitized: Record<string, unknown> = {}
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      sanitized[key] = '[REDACTED]'
    } else {
      sanitized[key] = sanitizeValue(val, depth + 1)
    }
  }
  return sanitized
}

export const logger = {
  info(message: string, meta?: Record<string, unknown>) {
    const payload = meta ? ` ${JSON.stringify(sanitizeValue(meta))}` : ''
    console.info(`[brightminds-api] INFO: ${message}${payload}`)
  },
  warn(message: string, meta?: Record<string, unknown>) {
    const payload = meta ? ` ${JSON.stringify(sanitizeValue(meta))}` : ''
    console.warn(`[brightminds-api] WARN: ${message}${payload}`)
  },
  error(message: string, meta?: Record<string, unknown>) {
    const payload = meta ? ` ${JSON.stringify(sanitizeValue(meta))}` : ''
    console.error(`[brightminds-api] ERROR: ${message}${payload}`)
  },
}

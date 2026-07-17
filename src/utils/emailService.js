import { CONTACT_EMAIL } from './links'

/**
 * Builds a mailto URL and opens the user's email client.
 * @param {{ name: string, email: string, subject?: string, message: string }} data
 * @returns {{ ok: boolean, error?: string }}
 */
export function sendMailto({ name, email, subject = '', message }) {
  const trimmedName = name?.trim()
  const trimmedEmail = email?.trim()
  const trimmedMessage = message?.trim()
  const trimmedSubject = subject?.trim()

  if (!trimmedName) {
    return { ok: false, error: 'Please enter your name.' }
  }
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }
  if (!trimmedMessage || trimmedMessage.length < 10) {
    return { ok: false, error: 'Please write a message of at least 10 characters.' }
  }

  const mailSubject =
    trimmedSubject || `Portfolio inquiry from ${trimmedName}`

  const body = [
    `Name: ${trimmedName}`,
    `Email: ${trimmedEmail}`,
    '',
    trimmedMessage,
  ].join('\n')

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`

  window.location.href = mailto
  return { ok: true }
}

export { CONTACT_EMAIL }

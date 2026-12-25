import { useEffect, useState, type ChangeEvent, type SubmitEvent } from 'react'
import { sendContact, type ContactPayload, type FieldErrors } from '../lib/api'

type Status = 'idle' | 'sending' | 'success' | 'error'

const emptyForm = { name: '', email: '', website: '', message: '' }

// Same rules as the server, so people see mistakes before submitting
const validate = (values: typeof emptyForm): FieldErrors => {
  const errors: FieldErrors = {}
  const name = values.name.trim()
  const message = values.message.trim()

  if (name.length < 2 || name.length > 100) errors.name = ['Enter your name (2-100 characters).']
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim()) || values.email.length > 254) {
    errors.email = ['Enter a valid email address.']
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = ['Write a message between 10 and 2000 characters.']
  }
  if (values.website.length > 200) errors.website = ['That address is too long.']
  return errors
}

const inputClass =
  'w-full rounded-lg border border-white/15 bg-neutral-900 px-4 py-3 text-white placeholder:text-neutral-500 focus:border-accent focus:outline-none'

export default function Contact() {
  const [values, setValues] = useState(emptyForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [feedback, setFeedback] = useState('')
  const [slow, setSlow] = useState(false)

  // If sending takes a while, the server is probably waking up
  useEffect(() => {
    if (status !== 'sending') {
      setSlow(false)
      return
    }
    const timer = setTimeout(() => setSlow(true), 4000)
    return () => clearTimeout(timer)
  }, [status])

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setStatus('sending')
    setFeedback('')

    const payload: ContactPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
      ...(values.website.trim() && { website: values.website.trim() }),
    }
    const result = await sendContact(payload)

    if (result.ok) {
      setStatus('success')
      setFeedback(result.message)
      setValues(emptyForm)
      setErrors({})
    } else {
      setStatus('error')
      setFeedback(result.message)
      setErrors(result.fieldErrors ?? {})
    }
  }

  const fieldError = (field: keyof ContactPayload) =>
    errors[field]?.[0] && (
      <p id={`${field}-error`} className="mt-1 text-sm text-red-400">
        {errors[field]?.[0]}
      </p>
    )

  const ariaFor = (field: keyof ContactPayload) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  })

  return (
    <section id="contact" className="mx-auto max-w-5xl px-5 py-20">
      <h2 className="font-heading text-3xl font-bold text-white">Get in touch</h2>
      <p className="mt-2 text-neutral-400">
        Have a project or an opportunity in mind? Send me a message.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-xl space-y-5">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm text-neutral-300">Name</label>
          <input id="name" name="name" autoComplete="name" value={values.name} onChange={handleChange} className={inputClass} {...ariaFor('name')} />
          {fieldError('name')}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm text-neutral-300">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={handleChange} className={inputClass} {...ariaFor('email')} />
          {fieldError('email')}
        </div>

        <div>
          <label htmlFor="website" className="mb-1 block text-sm text-neutral-300">
            Website <span className="text-neutral-500">(optional)</span>
          </label>
          <input id="website" name="website" autoComplete="url" placeholder="yoursite.com" value={values.website} onChange={handleChange} className={inputClass} {...ariaFor('website')} />
          {fieldError('website')}
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm text-neutral-300">Message</label>
          <textarea id="message" name="message" rows={5} value={values.message} onChange={handleChange} className={inputClass} {...ariaFor('message')} />
          {fieldError('message')}
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-lg bg-accent px-6 py-3 font-medium text-neutral-950 transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>

        <div aria-live="polite" className="min-h-6 text-sm">
          {slow && status === 'sending' && (
            <p className="text-neutral-400">
              Waking up the server, this can take up to a minute the first time.
            </p>
          )}
          {status === 'success' && <p className="text-green-400">{feedback}</p>}
          {status === 'error' && <p className="text-red-400">{feedback}</p>}
        </div>
      </form>
    </section>
  )
}

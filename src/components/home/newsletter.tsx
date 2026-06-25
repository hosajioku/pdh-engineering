'use client'

import { useActionState } from 'react'
import { Mail, Send } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import { submitNewsletter } from '@/lib/actions'
import type { FormState } from '@/lib/actions'

export function Newsletter() {
  const [state, formAction, isPending] = useActionState<FormState, FormData>(submitNewsletter, null)

  return (
    <section className="border-t border-border-light bg-background-alt">
      <Container className="py-16 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Mail className="size-6" />
          </div>

          <h2 className="text-h1 md:text-display-l mb-4">
            Stay Connected
          </h2>
          <p className="text-body-large text-text-secondary mb-8">
            Subscribe to our newsletter for industry insights, project highlights,
            and exclusive offers from PDH Engineering.
          </p>

          {state?.success ? (
            <div className="rounded-xl border border-success/30 bg-success/5 p-6">
              <p className="font-semibold text-success">Thank you for subscribing!</p>
              <p className="text-sm text-text-secondary mt-1">
                We&apos;ll keep you updated with the latest from PDH Engineering.
              </p>
            </div>
          ) : (
            <form
              action={formAction}
              className="flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder="Enter your email address"
                className="w-full flex-1 rounded-lg border border-border-medium bg-white px-4 py-3 text-body text-text-primary placeholder:text-text-secondary/50 focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              />
              <Button type="submit" disabled={isPending} size="default">
                <Send className="size-4" />
                {isPending ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          )}

          {state?.success === false && state.error && (
            <p className="mt-3 text-caption text-error">{state.error}</p>
          )}

          <p className="mt-4 text-caption text-text-secondary">
            No spam — unsubscribe anytime. We respect your inbox.
          </p>
        </div>
      </Container>
    </section>
  )
}


import { createFileRoute, Link } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useState } from 'react'

import type { ChangeEvent, SubmitEventHandler } from 'react'

import { Button } from '@primereact/ui/button'
import { Card } from '@primereact/ui/card'
import { InputText } from '@primereact/ui/inputtext'
import { Label } from '@primereact/ui/label'
import { Divider } from 'primereact/divider'
import { Message } from 'primereact/message'

import { authClient } from '@/lib/auth-client'
import { m } from '#/paraglide/messages'

type LoginFormValues = {
  email: string
  password: string
}

export const Route = createFileRoute('/login')({
  component: Login,
})

function Login() {
  const [error, setError] = useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      email: '',
      password: '',
    } satisfies LoginFormValues,

    onSubmit: async ({ value }: { value: LoginFormValues }) => {
      setError(null)

      try {
        const result = await authClient.signIn.email({
          ...value,
          callbackURL: '/dashboard',
        })

        if (result.error) {
          setError(result.error.message ?? m.ui_login_failed())
        }
      } catch {
        setError(m.ui_something_went_wrong())
      }
    },
  })

  const handleGoogleLogin = async (): Promise<void> => {
    setError(null)

    try {
      const result = await authClient.signIn.social({
        provider: 'google',
        callbackURL: '/dashboard',
      })

      if (result.error) {
        setError(result.error.message ?? m.ui_google_login_failed())
      }
    } catch {
      setError(m.ui_something_went_wrong())
    }
  }

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault()
    void form.handleSubmit()
  }

  return (
    <div className="w-full h-full min-h-screen bg-surface-0 dark:bg-surface-900 flex items-center justify-center p-4">
      <Card.Root className="w-full max-w-sm mx-auto">
        <Card.Body className="space-y-6 bg-surface-50 dark:bg-surface-800 rounded-md">

          {/* Header */}
          <Card.Caption>
            <Card.Title>{m.ui_welcome_back()}</Card.Title>
            <Card.Subtitle>
              {m.ui_sign_in_account()}
            </Card.Subtitle>
          </Card.Caption>

          {/* Error Message */}
          {error && (
            <Message.Root severity="error">
              <Message.Content>
                <Message.Icon />
                <Message.Text>{error}</Message.Text>
              </Message.Content>
            </Message.Root>
          )}

          {/* Form Content */}
          <Card.Content>
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <form.Field
                name="email"
                validators={{
                  onBlur: ({ value }: { value: string }) =>
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                      ? m.ui_enter_valid_email()
                      : undefined,
                }}
              >
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">{m.ui_email()}</Label>

                    <InputText
                      id="email"
                      type="email"
                      className="w-full"
                      placeholder={m.ui_email_example()}
                      value={field.state.value}
                      onChange={(event: ChangeEvent<HTMLInputElement>) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                    />

                    {field.state.meta.errors.map((message) => (
                      <small
                        key={message}
                        className="text-red-500"
                      >
                        {message}
                      </small>
                    ))}
                  </div>
                )}
              </form.Field>

              {/* Password */}
              <form.Field
                name="password"
                validators={{
                  onBlur: ({ value }: { value: string }) =>
                    !value ? m.ui_password_required() : undefined,
                }}
              >
                {(field) => (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">
                        {m.ui_password()}
                      </Label>

                      <Button
                        as={Link}
                        to="/forgot-password"
                        variant="link"
                        className="p-0"
                      >
                        {m.ui_forgot_password()}
                      </Button>
                    </div>

                    <InputText
                      id="password"
                      type="password"
                      className="w-full"
                      placeholder={m.ui_enter_password()}
                      value={field.state.value}
                      onChange={(event: ChangeEvent<HTMLInputElement>) =>
                        field.handleChange(event.target.value)
                      }
                      onBlur={field.handleBlur}
                    />

                    {field.state.meta.errors.map((message) => (
                      <small
                        key={message}
                        className="text-red-500"
                      >
                        {message}
                      </small>
                    ))}
                  </div>
                )}
              </form.Field>

              {/* Submit Button */}
              <form.Subscribe
                selector={(state) => ({
                  canSubmit: state.canSubmit,
                  isSubmitting: state.isSubmitting,
                })}
              >
                {({ canSubmit, isSubmitting }) => (
                  <Button
                    type="submit"
                    className="w-full"
                    loading={isSubmitting}
                    disabled={!canSubmit || isSubmitting}
                  >
                    {m.ui_sign_in()}
                  </Button>
                )}
              </form.Subscribe>
            </form>
          </Card.Content>

          {/* Footer */}
          <Card.Footer className="flex flex-col gap-4">

            <div className="flex items-center gap-3 w-full">
              <Divider className="flex-1" />
              <span className="text-sm text-surface-500">
                {m.ui_or()}
              </span>
              <Divider className="flex-1" />
            </div>

            <Button
              severity="secondary"
              variant="outlined"
              className="w-full"
              onClick={handleGoogleLogin}
            >
              {m.ui_continue_google()}
            </Button>

            <div className="text-center text-sm text-surface-500">
              {m.ui_no_account()}{' '}
              <Button
                as={Link}
                to="/register"
                variant="link"
                className="p-0"
              >
                {m.ui_register()}
              </Button>
            </div>

          </Card.Footer>
        </Card.Body>
      </Card.Root>
    </div>
  )
}

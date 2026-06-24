import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Archive } from 'lucide-react'
import { Button, Input } from '../components/ui'
import { supabase } from '../lib/supabase'

type LoginFormValues = {
  email: string
  password: string
}

export function Login() {
  const navigate = useNavigate()
  const [authError, setAuthError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>()

  const onSubmit = async ({ email, password }: LoginFormValues) => {
    setAuthError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setAuthError(error.message)
      return
    }

    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex size-11 items-center justify-center rounded-[12px] bg-gradient-to-br from-blue-500 to-brand shadow-[0_2px_8px_rgba(0,113,227,0.28)]">
            <Archive className="size-5 text-white" strokeWidth={2.25} />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Welcome back
          </h1>
          <p className="mt-1 text-sm text-muted">
            Sign in to your Archivo account
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_24px_rgba(0,0,0,0.04)]">
          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
            {authError && (
              <div
                role="alert"
                className="rounded-[10px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
              >
                {authError}
              </div>
            )}

            <Input
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Enter a valid email address',
                },
              })}
            />

            <Input
              label="Password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
            />

            <Button type="submit" loading={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-500">
  Don't have an account?{' '}
  <button
    type="button"
    onClick={() => navigate('/register')}
    className="font-medium text-blue-600 hover:underline"
  >
    Create one
  </button>
</p>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { Archive } from 'lucide-react'
import { Button, Input } from '../components/ui'
import { supabase } from '../lib/supabase'

type RegisterFormValues = {
  email: string
  password: string
  confirmPassword: string
}

export function Register() {
  const navigate = useNavigate()

  const [authError, setAuthError] =
    useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>()

  const onSubmit = async ({
    email,
    password,
  }: RegisterFormValues) => {
    setAuthError(null)

    const { error } =
      await supabase.auth.signUp({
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
            <Archive
              className="size-5 text-white"
              strokeWidth={2.25}
            />
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Create your account
          </h1>

          <p className="mt-1 text-sm text-muted">
            Start organizing your home with Archivo
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_2px_24px_rgba(0,0,0,0.04)]">

          <form
            className="space-y-5"
            onSubmit={handleSubmit(onSubmit)}
          >

            {authError && (
              <div className="rounded-[10px] border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                {authError}
              </div>
            )}

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              error={errors.email?.message}
              {...register('email', {
                required: 'Email is required',
              })}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message:
                    'Password must be at least 6 characters',
                },
              })}
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              error={
                errors.confirmPassword?.message
              }
              {...register(
                'confirmPassword',
                {
                  validate: (value) =>
                    value === watch('password') ||
                    'Passwords do not match',
                }
              )}
            />

            <Button
              type="submit"
              loading={isSubmitting}
            >
              Create Account
            </Button>

          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-blue-600"
            >
              Sign In
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}
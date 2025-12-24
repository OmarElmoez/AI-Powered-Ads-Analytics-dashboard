import Logo from '@/assets/logo-atmk.svg?react'
import { Star } from '../assets'
import SignWithGoogle from '../components/SignWithGoogle'
import { Input } from '@/components/ui/input'
import PasswordInput from '../components/PasswordInput'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { signInSchema, type TSignInValues } from "../schemas";
import { authenticateGoogleUser, signInUser } from "@/features/auth/services";
import { isApiError } from "@/lib/api-helper.ts";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store";
import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";

const SignIn = () => {

  const navigate = useNavigate();
  const [params] = useSearchParams()
  const googleAccessToken = params.get('googleAccessToken')

  const [loadingGoogleAuthentication, setLoadingGoogleAuthentication] = useState(false)

  const form = useForm<TSignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: TSignInValues) => {
    const res = await signInUser({data})
    if (isApiError(res)) {
      toast.error(res.message)
      return;
    }

    useAuthStore.getState().setTokens({
      accessToken: res.accessToken,
      refreshToken: res.refreshToken,
    })

    window.location.assign(res.redirectUrl)
  }


  useEffect(() => {
    const authenticateUser = async () => {
      setLoadingGoogleAuthentication(true)
      const res = await authenticateGoogleUser({googleAccessToken: googleAccessToken!})
      if (isApiError(res)) {
        toast.error(res.message)
        setLoadingGoogleAuthentication(false)
        return;
      }

      useAuthStore.getState().setTokens({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      })

      params.delete('googleAccessToken')
      setLoadingGoogleAuthentication(false)
      navigate('/auth/organization-type')

    }

    if (googleAccessToken) {
      authenticateUser()
    }
  }, [googleAccessToken, navigate, params])

  return (
    <>
      {loadingGoogleAuthentication && <section className="flex items-center justify-center h-full">
        <LoadingSpinner size={50}/>
      </section>}
      {!loadingGoogleAuthentication && <section>
        <Logo/>
        <div className='flex flex-col h-full mt-12 gap-10'>
          <div className='flex items-center gap-4'>
            <Star/>
            <h1 className='text-text-black-1 font-semibold lg:text-[28px] md:text-[23px] text-[20px]'>Sign in to get
              started</h1>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="email"
                control={form.control}
                render={({field, fieldState}) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="email" data-required={true}>
                      Email
                    </FieldLabel>
                    <Input id="email" aria-invalid={fieldState.invalid} placeholder="Enter your email" {...field} />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]}/>
                    )}
                  </Field>
                )}
              />

              <Controller
                name="password"
                control={form.control}
                render={({field, fieldState}) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="password" data-required={true}>
                      Password
                    </FieldLabel>
                    <PasswordInput aria_invalid={fieldState.invalid} id="password" field={field}
                                   hasError={fieldState.invalid}/>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]}/>
                    )}
                  </Field>
                )}
              />

              <Button
                type="submit"
                className='md:mt-4 mt-6'
                disabled={form.formState.isSubmitting}
              >
                Sign in
              </Button>

            </FieldGroup>
          </form>

          <div className='w-full flex justify-center items-center relative'>
            <div className='h-px w-[90%] bg-black mt-2'></div>
            <span
              className='absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] px-6 bg-white'>or</span>
          </div>

          <SignWithGoogle/>

          <footer className='flex flex-col justify-center items-center gap-4 w-full'>
            <p className='text-sub-heading font-medium text-sm'>
              Don't have an account ? <Link to="/auth" className='underline'>Sign up</Link>
            </p>
            <p>By proceeding, you agree to our <span
              className="underline font-semibold">Terms of Service</span> and <span className="underline font-semibold">Privacy Policy</span>
            </p>
          </footer>
        </div>
      </section>}
    </>
  )
}
export default SignIn
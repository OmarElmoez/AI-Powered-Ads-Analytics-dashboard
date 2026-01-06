import Logo from '@/assets/logo-atmk.svg?react'
import { Star } from '../assets'
import SignWithGoogle from '../components/SignWithGoogle'
import { Input } from '@/components/ui/input'
import PasswordInput from '../components/PasswordInput'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { type TSignUpValues, signUpSchema } from "../schemas";
import { signUpUser } from "@/features/auth/services";
import { toast } from "sonner";
import { isApiError } from "@/lib/api-helper.ts";
import { useAuthStore } from "@/features/auth/store";
import { useTheme } from "@/providers/Theme.tsx";

const SignUp = () => {
  const form = useForm<TSignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
  })
  const {theme} =  useTheme()
  const onSubmit = async (data: TSignUpValues) => {
    const res = await signUpUser({data})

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

  return (
    <section>
      <Logo color={theme === "dark" ? "white" : "text-background"} />
      <div className='flex flex-col h-full mt-12 gap-10'>
        <div className='flex items-center gap-4'>
          <Star />
          <h1 className='text-text-black-1 font-semibold lg:text-[28px] md:text-[23px] text-[20px]'>Sign up to get started</h1>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="firstName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} >
                  <FieldLabel htmlFor="fname" data-required={true}>
                    First Name
                  </FieldLabel>
                  <Input id="fname" aria-invalid={fieldState.invalid} placeholder="Enter your first name" {...field} />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="lastName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} >
                  <FieldLabel htmlFor="lname" data-required={true}>
                    Last Name
                  </FieldLabel>
                  <Input id="lname" aria-invalid={fieldState.invalid} placeholder="Enter your last name" {...field} />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email" data-required={true}>
                    Email
                  </FieldLabel>
                  <Input id="email" aria-invalid={fieldState.invalid} placeholder="Enter your email" {...field} />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="password" data-required={true}>
                    Password
                  </FieldLabel>
                  <PasswordInput aria_invalid={fieldState.invalid} id="password" field={field} hasError={fieldState.invalid} />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button
              type="submit"
              className='md:mt-4 mt-6'
              disabled={form.formState.isSubmitting}
            >
              Sign up
            </Button>

          </FieldGroup>
        </form>

        <div className='w-full flex justify-center items-center relative'>
          <div className='h-px w-[90%] bg-black mt-2'></div>
          <span className='absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] px-6 bg-background'>or</span>
        </div>

        <SignWithGoogle />

        <footer className='flex flex-col justify-center items-center gap-4 w-full'>
          <p className='text-sub-heading font-medium text-sm'>
            Already have an account ? <Link to="sign-in" className='underline'>Login</Link>`
          </p>
          <p>By proceeding, you agree to our <Link to="/terms-of-services" className="underline font-semibold">Terms of Service</Link> and <Link to="/privacy-policy" className="underline font-semibold">Privacy Policy</Link></p>
        </footer >
      </div>
    </section>
  )
}
export default SignUp
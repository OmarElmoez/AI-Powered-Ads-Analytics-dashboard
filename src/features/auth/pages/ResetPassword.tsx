import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field.tsx";
import { Controller, useForm } from "react-hook-form";
import { Input } from "@/components/ui/input.tsx";
import PasswordInput from "@/features/auth/components/PasswordInput.tsx";
import { Button } from "@/components/ui/button.tsx";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, type TResetPasswordValues } from "@/features/auth/schemas";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { forgetPassword, resetPassword } from "@/features/auth/services";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { CheckCircle } from "lucide-react";
import { isApiError } from "@/lib/api-helper.ts";

const RestPassword = () => {

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [params] = useSearchParams()
  const navigate = useNavigate();

  const [showPasswordFields] = useState(() => {
    return !!params.get('reset-token')
  })

  const form = useForm<TResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: "",
      newPassword: "",
      reEnteredPassword: ""
    }
  });

  const onSubmitHandler = async (data: TResetPasswordValues) => {
    setIsSubmitting(true)
    if (!showPasswordFields) {
      const valid = await form.trigger(['email'])
      if (!valid) {
        setIsSubmitting(false)
        return
      }
      const res = await forgetPassword({email: data.email})
      if (typeof res !== 'string') {
        toast.error(res.message)
        setIsSubmitting(false)
        return;
      }
      setIsSuccess(true)
    }

    if (showPasswordFields) {
      const valid = await form.trigger(['newPassword', 'reEnteredPassword'])
      if (!valid) {
        setIsSubmitting(false)
        return
      }
      const res = await resetPassword({newPassword: data.newPassword, reEnteredPassword: data.reEnteredPassword, resetToken: params.get('reset-token')!})
      if (isApiError(res)) {
        toast.error(res.message)
        return
      }
      toast.success(res.successMessage)
      params.delete('reset-token')
      navigate('/auth/sign-in')
      setIsSubmitting(false)
    }
  }

  return (
    <>

      {!isSuccess && <form onSubmit={async (e) => {
        e.preventDefault();
        await onSubmitHandler(form.getValues());
      }} className="h-full flex flex-col justify-center">
        <FieldGroup>
          {!showPasswordFields && <Controller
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
          />}

          {showPasswordFields &&
              <>
                  <Controller
                      name="newPassword"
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

                  <Controller
                      name="reEnteredPassword"
                      control={form.control}
                      render={({field, fieldState}) => (
                        <Field data-invalid={fieldState.invalid}>
                          <FieldLabel htmlFor="confirm-password" data-required={true}>
                            Confirm Password
                          </FieldLabel>
                          <PasswordInput aria_invalid={fieldState.invalid} id="confirm-password" field={field}
                                         hasError={fieldState.invalid}/>
                          {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]}/>
                          )}
                        </Field>
                      )}
                  />
              </>
          }

          <Button
            type="submit"
            className='md:mt-4 mt-6'
            disabled={isSubmitting}
          >
            {isSubmitting ?
              <LoadingSpinner size={10} color="white"/> : showPasswordFields ? "Confirm Password" : "Reset Password"}
          </Button>

        </FieldGroup>
      </form>}

      {isSuccess && (
        <div className="h-full flex flex-col justify-center">
          <div className="bg-card border rounded-2xl shadow-sm p-8 text-center">

            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-500" />
            </div>

            <h1 className="text-2xl font-semibold mb-2">
              Check your email
            </h1>

            <p className="text-muted-foreground mb-6">
              please check your email for further instructions.
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default RestPassword
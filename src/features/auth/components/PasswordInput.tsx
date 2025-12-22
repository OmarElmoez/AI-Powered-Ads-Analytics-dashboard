import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff } from "lucide-react"
import type { ControllerRenderProps, FieldValues } from "react-hook-form";

const PasswordInput = <T extends FieldValues>({
                                                field,
                                                hasError,
                                                id,
                                                aria_invalid,
                                              }: {
  field: ControllerRenderProps<T>;
  hasError: boolean,
  id?: string,
  aria_invalid?: boolean | "false" | "true" | "grammar" | "spelling" | undefined,
}) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="relative">
      <Input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        className={`pr-12 ${hasError ? "border-red-500!" : ""}`}
        {...field}
        id={id}
        aria-invalid={aria_invalid}
      />
      <button
        type="button"
        className="absolute right-3 top-1/2 -translate-y-1/2"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? "Hide password" : "Show password"}
      >
        {showPassword ? (
          <EyeOff className="text-sub-heading" size={25}/>
        ) : (
          <Eye className="text-sub-heading" size={25}/>
        )}
      </button>
    </div>
  )
}

export default PasswordInput
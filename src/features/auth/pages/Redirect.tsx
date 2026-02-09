import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { useEffect } from "react";
import { authenticateGoogleUser, getCurrentUser } from "@/features/auth/services";
import { isApiError } from "@/lib/api-helper.ts";
import { useAuthStore } from "@/features/auth/store";
import { useNavigate } from "react-router-dom";

const Redirect = () => {

  const navigate = useNavigate();

  useEffect(() => {
    const authenticateUser = async () => {
      const res = await authenticateGoogleUser()
      if (isApiError(res)) {
        throw new Error(res.message)
      }

      useAuthStore.getState().setTokens({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      })

      const user = await getCurrentUser()
      useAuthStore.getState().setUser(user)


      if (!user?.role || !user.organization_type) {
        navigate('/auth/organization-type', { replace: true })
        return;
      } else if (!user?.brand) {
        navigate('/auth/setup-workspace/brand', { replace: true })
        return;
      } else {
        navigate('/', { replace: true })
      }
    }

      authenticateUser()

  }, [navigate])

  return (
    <LoadingSpinner size={50} />
  )
}

export default Redirect
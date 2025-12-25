import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { useEffect } from "react";
import { authenticateGoogleUser, getCurrentUser } from "@/features/auth/services";
import { isApiError } from "@/lib/api-helper.ts";
import { useAuthStore } from "@/features/auth/store";
import { useNavigate, useSearchParams } from "react-router-dom";

const Redirect = () => {

  const navigate = useNavigate();
  const [params] = useSearchParams()
  const googleAccessToken = params.get('googleAccessToken')

  useEffect(() => {
    const authenticateUser = async () => {
      const res = await authenticateGoogleUser({googleAccessToken: googleAccessToken!})
      if (isApiError(res)) {
        throw new Error(res.message)
      }

      useAuthStore.getState().setTokens({
        accessToken: res.accessToken,
        refreshToken: res.refreshToken,
      })

      const user = await getCurrentUser()
      useAuthStore.getState().setUser(user)

      params.delete('googleAccessToken')

      console.log('=========== user data: ', user);

      if (!user?.role || !user.organization_type) {
        navigate('/auth/organization-type', { replace: true })
        return;
      } else if (!user?.brandId) {
        navigate('/auth/setup-brand', { replace: true })
        return;
      }
      else {
        navigate('/', { replace: true })
      }
    }

    if (googleAccessToken) {
      authenticateUser()
    }
  }, [googleAccessToken, navigate, params])

  return (
    <LoadingSpinner size={50} />
  )
}

export default Redirect
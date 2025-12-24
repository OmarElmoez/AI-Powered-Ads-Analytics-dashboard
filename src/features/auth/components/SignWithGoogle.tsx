import { useMatch } from "react-router-dom";
import { GoogleLogo } from "../assets";
import { apiClient } from "@/lib/axios.ts";
const SignWithGoogle = () => {

  const isSigninForm = useMatch('/auth/sign-in')

  const connectGoogle = async () => {
    const {data} = await apiClient.post('/auth/signin/oauth')

    window.location.href = data.oAuthUrl
  }

  return (
    <div className="dt:py-[18px] py-4 px-3 rounded-lg border border-lines-boarders flex justify-center items-center cursor-pointer" onClick={connectGoogle}>
      <div className="flex items-center gap-2">
        <GoogleLogo className="w-6 h-6" />
        <h4 className="text-text-black-2 font-semibold text-[16px]">Sign {isSigninForm ? 'in' : 'up'} with Google</h4>
      </div>
    </div>
  )
}

export default SignWithGoogle
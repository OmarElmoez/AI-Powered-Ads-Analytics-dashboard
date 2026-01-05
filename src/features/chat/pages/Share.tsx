import { cn } from "@/lib/utils"
import ResponseChat from "../components/response-chat/ResponseChat"

const Share = () => {
    return (

        <div className={cn("flex flex-col justify-between h-full max-w-7xl mx-auto")}>
            <ResponseChat />
        </div>
    )
}

export default Share
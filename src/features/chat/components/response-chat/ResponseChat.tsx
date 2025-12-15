import { Message, MessageAvatar, MessageContent } from "@/components/ui/shadcn-io/ai/message"
import { Response } from "@/components/ui/shadcn-io/ai/response"
import { Fragment } from "react/jsx-runtime";
import { NormallAnimationResponse } from "../AnimationResponse";
import type { TMessages } from "../../hooks/useChat";



const ResponseChat = ({ messages }: { messages: TMessages[] }) => {

    if (messages?.length === 0) return
    return (

        <div className="flex flex-col gap-4 p-8 pt-0 w-full h-[70vh]  max-w-full overflow-y-auto">
            {messages?.map((item, index) => (
                <Fragment key={index}>
                    <Message from="user">
                        <MessageAvatar src="https://github.com/dovazencot.png" name="User" />
                        <MessageContent>
                            {item?.user}
                        </MessageContent>
                    </Message>
                    <Message from="assistant" className="relative">
                        <Response>
                            {item?.ai}

                        </Response>
                        {item?.isLoading && <NormallAnimationResponse />}
                    </Message>
                </Fragment>
            ))}

        </div>
    )
}

export default ResponseChat
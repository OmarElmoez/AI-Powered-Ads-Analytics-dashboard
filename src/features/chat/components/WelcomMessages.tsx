import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";


const welcomeMessages = [
    "Ready when you are.",
    "How can I help you today?",
    "Ask me anything.",
    "Let's get started 🚀",
    "What’s on your mind?"
];

const WelcomMessages = () => {
    const [searchParams] = useSearchParams();
    let chatId = searchParams.get("chatId");
    const [message, setMessage] = useState("");

    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * welcomeMessages.length);
        setMessage(welcomeMessages[randomIndex]);
    }, [chatId]);

    return (
        <div className="mb-8 flex justify-center items-center text-lg lg:text-xl font-medium">{message}</div>
    )
}

export default WelcomMessages
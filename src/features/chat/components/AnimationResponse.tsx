import { ChevronRight } from 'lucide-react';

export const NormallAnimationResponse = () => {
    return (
        <>
            <style>
                {`
          @keyframes pulseSmooth {
            0%   { transform: scale(0.9); }
            50%  { transform: scale(1.1);  }
            100% { transform: scale(0.9);  }
          }
        `}
            </style>

            <div
                className='w-4 h-4 rounded-full bg-black'
                style={{
                    animation: "pulseSmooth 1s ease-in-out infinite",
                }}
            />
        </>
    );
};



export const ThinkingAnimationResponse = ({ text }: { text: string }) => {
    const duration = 1;

    return (
        <>
            <style>
                {`
          @keyframes shimmer {
            0%, 100% { color: #6b7280 }
            50% { color: #d1d5db }
          }
        `}
            </style>
            <div className="flex items-center gap-1">
                <span>
                    {text.split("").map((char, i) => (
                        <span
                            key={i}
                            className='md:text-lg text-base'
                            style={{
                                animation: `shimmer ${duration}s ease-in-out infinite`,
                                animationDelay: `${(i * duration) / text.length}s`,
                            }}
                        >
                            {char}
                        </span>
                    ))}
                </span>
                <ChevronRight className='size-5 text-[#6b7280]' />
            </div>

        </>
    );
};

export const AnimationResponse = () => {
    // const [step, setStep] = useState<"normal" | "thinking">("normal");

    // useEffect(() => {
    //     const timer = setTimeout(() => {
    //         setStep("thinking");
    //     }, 1500);

    //     return () => clearTimeout(timer);
    // }, []);

    // if (step === "normal") {
    //     return <NormallAnimationResponse />;
    // }

    // return <ThinkingAnimationResponse text="Thinking" />;
    return <NormallAnimationResponse />;
};







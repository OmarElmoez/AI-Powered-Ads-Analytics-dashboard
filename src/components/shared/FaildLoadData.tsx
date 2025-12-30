import { Button } from "../ui/button"


const FaildLoadData = ({ text, refetch }: { text?: string, refetch: () => void }) => {
    return (
        <div className="flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground">
            <p className="text-center">{text ? text : "Failed to load data."}</p>
            <Button
                size="sm"
                variant="outline"
                onClick={() => refetch()}
            >
                Try again
            </Button>
        </div>
    )
}

export default FaildLoadData
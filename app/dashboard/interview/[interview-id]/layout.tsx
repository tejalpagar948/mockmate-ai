import { WebcamProvider } from "@/app/context/webcam-context";
import { Toaster } from "sonner";

export default function InterviewLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <WebcamProvider>
            {children}
            <Toaster
                theme="dark"
                position="top-right"
                toastOptions={{
                    style: {
                        background: "#202020",
                        border: "1px solid #303030",
                        color: "#F5F2EB",
                    },
                }}
            />
        </WebcamProvider>
    );
}

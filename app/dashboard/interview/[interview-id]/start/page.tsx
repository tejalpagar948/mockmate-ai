// app/dashboard/interview/[interview-id]/start/page.tsx
import { getInterviewDetails } from "@/utils/queries";
import { redirect } from "next/navigation";
import { InterviewDataProvider } from "@/app/context/interview-data-context";
import Navbar from "@/components/homepage/sections/navbar";
import Footer from "@/components/homepage/sections/footer";
import StartClient from "./StartClient";

interface StartPageProps {
  params: Promise<{ "interview-id": string }>;
}

export default async function StartPage({ params }: StartPageProps) {
  const { "interview-id": interviewId } = await params;
  const interviewData = await getInterviewDetails(interviewId);

  if (interviewData?.status === "completed") {
    redirect(`/dashboard/interview/${interviewId}/feedback`);
  }

  return (
    <>
      <Navbar variant="dashboard" />
      <main className="flex flex-1 flex-col">
        <InterviewDataProvider interviewId={interviewId} initialData={interviewData}>
          <StartClient />
        </InterviewDataProvider>
      </main>
      <Footer />
    </>
  );
}
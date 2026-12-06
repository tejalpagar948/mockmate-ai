// app/dashboard/interview/[interview-id]/page.tsx
import { getInterviewDetails } from "@/utils/queries";
import { InterviewDataProvider } from "@/app/context/interview-data-context";
import Navbar from "@/components/homepage/sections/navbar";
import Footer from "@/components/homepage/sections/footer";
import InterviewClient from "./InterviewClient";

interface InterviewPageProps {
  params: Promise<{ "interview-id": string }>;
}

export default async function InterviewPage({ params }: InterviewPageProps) {
  const { "interview-id": interviewId } = await params;
  const interviewData = await getInterviewDetails(interviewId);

  return (
    <>
      <Navbar variant="dashboard" />
      <main className="flex flex-1 flex-col">
        <InterviewDataProvider interviewId={interviewId} initialData={interviewData}>
          <InterviewClient />
        </InterviewDataProvider>
      </main>
      <Footer />
    </>
  );
}
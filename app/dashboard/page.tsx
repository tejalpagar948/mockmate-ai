// app/dashboard/page.tsx
import { getDashboardData, type DashboardData } from "@/utils/queries";
import { currentUser } from "@clerk/nextjs/server";
import Navbar from '@/components/homepage/sections/navbar';
import Footer from '@/components/homepage/sections/footer';
import Dashboard from '@/components/dashboard/sections/dashboard';

const emptyDashboardData: DashboardData = {
  sessions: [],
  sessionStats: {},
  overall: {
    totalSessions: 0,
    completedSessions: 0,
    totalQuestions: 0,
    answeredCount: 0,
    ratedCount: 0,
    avgRating: null,
  },
};

export default async function DashboardPage() {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress ?? "";

  let dashboardData: DashboardData = emptyDashboardData;

  try {
    dashboardData = await getDashboardData(email);
  } catch (error) {
    console.error("Dashboard DB fetch error:", error);
  }

  return (
    <>
      <Navbar variant="dashboard" />
      <main className="flex-1">
        <Dashboard
          interviewList={dashboardData.sessions}
          sessionStats={dashboardData.sessionStats}
          overallStats={dashboardData.overall}
        />
      </main>
      <Footer />
    </>
  );
}
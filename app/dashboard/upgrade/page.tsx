// app/dashboard/upgrade/page.tsx
import { currentUser } from "@clerk/nextjs/server";
import Navbar from '@/components/homepage/sections/navbar';
import Footer from '@/components/homepage/sections/footer';
import UpgradeClient from "./UpgradeClient";

export default async function UpgradePage() {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress ?? "";

  return (
    <>
      <Navbar variant="dashboard" />
      <main className="flex-1">
        <UpgradeClient userEmail={email} />
      </main>
      <Footer />
    </>
  );
}

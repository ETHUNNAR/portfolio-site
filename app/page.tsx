import { fetchAllServerData } from "@/lib/data/fetch-server";
import { HomeContent } from "@/components/home-content";

export const revalidate = 60; // Revalidate data every 60 seconds

export default async function Home() {
  const serverData = await fetchAllServerData();

  return <HomeContent serverData={serverData} />;
}

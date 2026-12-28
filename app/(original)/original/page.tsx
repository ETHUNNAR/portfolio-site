import { HomeContent } from "@/components/home-content";

// Rebuild daily so the year in the footer stays current
export const revalidate = 86400;

export default function Original() {
  return <HomeContent />;
}

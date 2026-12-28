import { MachinePage } from "@/components/machine/machine-page";

// Rebuild daily so the year in the footer stays current
export const revalidate = 86400;

export default function Home() {
  return <MachinePage />;
}

import { LandingView, landingMetadata } from "@/views/LandingView";

export const metadata = landingMetadata("en");

export default function Page() {
  return <LandingView lang="en" />;
}

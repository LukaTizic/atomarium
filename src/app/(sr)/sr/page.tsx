import { LandingView, landingMetadata } from "@/views/LandingView";

export const metadata = landingMetadata("sr");

export default function Page() {
  return <LandingView lang="sr" />;
}

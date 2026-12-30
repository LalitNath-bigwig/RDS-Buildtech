import CityPage from "@/components/sections/CityPage";
import { gurgaon } from "@/content/cities";

export const metadata = gurgaon.meta;

export default function GurgaonPage() {
  return <CityPage page={gurgaon} />;
}

import CityPage from "@/components/sections/CityPage";
import { noida } from "@/content/cities";

export const metadata = noida.meta;

export default function NoidaPage() {
  return <CityPage page={noida} />;
}

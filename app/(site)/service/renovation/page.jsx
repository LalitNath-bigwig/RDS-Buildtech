import ServicePage, { serviceMetadata } from "@/components/sections/ServicePage";

export const metadata = serviceMetadata("renovation");

export default function RenovationPage() {
  return <ServicePage id="renovation" />;
}

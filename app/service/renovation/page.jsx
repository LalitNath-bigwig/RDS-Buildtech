import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("renovation");

export default function RenovationPage() {
  return <ServicePage id="renovation" />;
}

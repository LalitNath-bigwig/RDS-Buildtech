import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("collaboration");

export default function CollaborationPage() {
  return <ServicePage id="collaboration" />;
}

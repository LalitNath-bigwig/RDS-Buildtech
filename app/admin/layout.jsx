export const metadata = {
  title: { template: "%s | RDS Admin", default: "Dashboard | RDS Admin" },
  description: "RDS Buildtech admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return children;
}

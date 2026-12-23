import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s · Lumora" },
  description: "Your learning activity, mastery, and review queue on Lumora.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}

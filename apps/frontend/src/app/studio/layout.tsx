import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Studio", template: "%s · Lumora" },
  description: "Author and manage your Lumora courses.",
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}

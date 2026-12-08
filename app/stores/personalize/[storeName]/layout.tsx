import type { ReactNode } from "react";

export default function PersonalizeLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="min-h-screen bg-white text-black">{children}</div>;
}

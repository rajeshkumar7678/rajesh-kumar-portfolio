import { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Dev Playground | Rajesh Kumar",
  description: "A suite of interactive tools for developers and designers.",
};

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen bg-background">
      {children}
    </section>
  );
}

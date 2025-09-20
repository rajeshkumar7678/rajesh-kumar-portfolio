"use client";
import IconCloud from "@/components/magicui/icon-cloud";
import { BorderBeam } from "./magicui/border-beam";
import Particles from "./magicui/particles";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";

const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "android",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "androidstudio",
  "sonarqube",
  "figma",
];

export function IconCloudDemo() {
  const { theme } = useTheme();
  const [color, setColor] = useState("#ffffff");

  useEffect(() => {
    setColor(theme === "dark" ? "#ffffff" : "#000000");
  }, [theme]);
  return (
    <section className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border bg-background  px-20 pb-20 pt-8 ">
      {/* <IconCloud iconSlugs={slugs} /> */}

      {/* <BorderBeam /> */}
      <Particles
        className="absolute inset-0"
        quantity={100}
        ease={80}
        color={color}
        refresh
      />
    </section>
  );
}

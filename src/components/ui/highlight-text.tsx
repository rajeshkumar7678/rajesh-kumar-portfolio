"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface HighlightTextProps {
  text: string;
  keywords?: {
    primary?: string[];
    bold?: string[];
  };
  className?: string;
}

export function HighlightText({
  text,
  keywords,
  className,
}: HighlightTextProps) {
  if (!keywords || (!keywords.primary?.length && !keywords.bold?.length)) {
    return <span className={className}>{text}</span>;
  }

  // Combine all keywords for processing
  const allKeywords = [...(keywords.primary || []), ...(keywords.bold || [])];

  // Sort keywords by length (longest first) to avoid partial matches
  const sortedKeywords = allKeywords.sort((a, b) => b.length - a.length);

  let processedText = text;
  const replacements: Array<{
    original: string;
    replacement: string;
    type: "primary" | "bold";
  }> = [];

  // Process each keyword
  sortedKeywords.forEach((keyword, index) => {
    const placeholder = `__KEYWORD_${index}__`;
    const keywordType = keywords.primary?.includes(keyword)
      ? "primary"
      : "bold";

    // Use case-insensitive regex with word boundaries for better matching
    const regex = new RegExp(
      `\\b${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
      "gi"
    );

    if (regex.test(processedText)) {
      processedText = processedText.replace(regex, placeholder);
      replacements.push({
        original: placeholder,
        replacement: keyword,
        type: keywordType,
      });
    }
  });

  // Split text by placeholders and create JSX
  const parts = processedText.split(/(__KEYWORD_\d+__)/);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const replacement = replacements.find((r) => r.original === part);
        if (replacement) {
          return (
            <span
              key={index}
              className={cn(
                replacement.type === "primary"
                  ? "text-primary font-semibold"
                  : "font-semibold"
              )}
            >
              {replacement.replacement}
            </span>
          );
        }
        return part;
      })}
    </span>
  );
}

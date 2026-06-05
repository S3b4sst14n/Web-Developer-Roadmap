"use client";

import { icons, type LucideProps } from "lucide-react";
import { HelpCircle } from "lucide-react";

interface IconProps extends LucideProps {
  name: string;
}

/** Render a lucide icon by its PascalCase name. Falls back to HelpCircle. */
export function Icon({ name, ...props }: IconProps) {
  const Cmp = (icons as Record<string, React.ComponentType<LucideProps>>)[name] ?? HelpCircle;
  return <Cmp {...props} />;
}

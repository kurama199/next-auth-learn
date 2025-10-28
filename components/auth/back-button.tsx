"use client";

import Link from "next/link";
import { Button } from "../ui/button";

interface BackButtonpProps {
  href: string;
  label: string;
}

export const BackButton = ({ href, label }: BackButtonpProps) => {
  return (
    <Button className="font-normal" variant="link" size="sm" asChild>
      <Link href={href} className="flex-1">
        {label}
      </Link>
    </Button>
  );
};

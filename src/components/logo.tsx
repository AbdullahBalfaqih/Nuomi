'use client';
import { cn } from "@/lib/utils";
import Image from "next/image";

type LogoProps = {
  className?: string;
};

export default function Logo({ className }: LogoProps) {
  const logoUrl = "/images/wood-craft-logo.png";
  
  return (
      <div className={cn("relative h-[62px] w-[228px]", className)}>
        <Image src={logoUrl} alt="Wood Craft Logo" fill sizes="228px" className="object-contain" />
      </div>
  );
}

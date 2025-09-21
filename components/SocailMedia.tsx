import { Facebook, Instagram, Twitter } from "lucide-react";
import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Props {
  className?: string;
  iconClassName?: string;
  tooltipClassName?: string;
}

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com",
    icon: <Facebook className="w-5 h-5" />,
  },
  {
    name: "Twitter",
    url: "https://www.twitter.com",
    icon: <Twitter className="w-5 h-5" />,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com",
    icon: <Instagram className="w-5 h-5" />,
  },
];

const SocailMedia = ({ className, iconClassName, tooltipClassName }: Props) => {
  return (
    <TooltipProvider>
      <div className={cn("flex items-center gap-3.5", className)}>
        {socialLinks.map((link) => (
          <Tooltip key={link?.name}>
            <TooltipTrigger asChild>
              <Link
                href={link?.url}
                key={link?.name}
                className={cn(
                  "p-2 border rounded-full hover:text-white hover:border-shop_light_green",
                  iconClassName
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link?.icon}
              </Link>
            </TooltipTrigger>
            <TooltipContent
              className={cn("bg-white text-darkColor font-semibold")}
            >
              {link?.name}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
};

export default SocailMedia;

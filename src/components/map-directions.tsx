import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { isAppleMobile } from "@/lib/map-links";

export function MapDirections({ googleUrl, appleUrl, className }: {
  googleUrl: string;
  appleUrl: string;
  className: string;
}) {
  const [appleMobile, setAppleMobile] = useState(false);
  const [newTab, setNewTab] = useState(true);
  useEffect(() => {
    const apple = isAppleMobile(navigator.userAgent, navigator.maxTouchPoints);
    setAppleMobile(apple);
    setNewTab(!apple && !window.matchMedia("(pointer: coarse)").matches);
  }, []);

  if (appleMobile) {
    return <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="link" className={className}>Open directions <ArrowUpRight /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-48">
        <DropdownMenuItem asChild><a className="min-h-11" href={googleUrl}><MapPin aria-hidden="true" />Google Maps</a></DropdownMenuItem>
        <DropdownMenuItem asChild><a className="min-h-11" href={appleUrl}><MapPin aria-hidden="true" />Apple Maps</a></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>;
  }
  const mapsLinkProps = newTab ? { target: "_blank", rel: "noreferrer" } : {};
  return <Button asChild variant="link" className={className}>
    <a href={googleUrl} {...mapsLinkProps}>Open directions <ArrowUpRight /></a>
  </Button>;
}
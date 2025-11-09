import Image from "next/image";
import logo from "@/public/LOGOTIPO-site.svg"; // caminho dentro da pasta public
import { cn } from '@/lib/utils';

export const Logo = ({ className }: { className?: string }) => {
  return (
    <Image
      src={logo}
      alt="Minha Logo"
      className={cn("h-8 w-auto", className)}
      priority
    />
  );
};
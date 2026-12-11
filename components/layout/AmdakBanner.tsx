import { ArrowUpRight } from "lucide-react";
import { AMDAK_URL } from "@/lib/site";

export default function AmdakBanner() {
  return (
    <a
      href={AMDAK_URL}
      target="_blank"
      rel="noopener"
      className="group fixed inset-x-0 top-0 z-[60] flex h-9 items-center justify-center gap-2 bg-[#F5C542] px-4 text-xs font-semibold text-black sm:text-sm"
    >
      <span>Explore Amdak Labs</span>
      <span className="hidden font-normal text-black/70 sm:inline">Software built in Ladakh</span>
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

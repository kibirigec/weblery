import { MARKETS } from "@/config/markets";

export function chatUrl(market, text = "Hi Weblery! I’d like to talk about a project.") {
  return `https://wa.me/${MARKETS[market].telephone.slice(1)}?text=${encodeURIComponent(text)}`;
}

import type { Metadata } from "next";
import GrantsPageClient from "./GrantsPageClient";

export const metadata: Metadata = {
  title: "Grant Rounds - VanGuard",
  description:
    "Browse community-funded quadratic funding rounds on VanGuard. Discover active, upcoming, and finalized grant rounds supporting projects on Stellar.",
  openGraph: {
    title: "Grant Rounds - VanGuard",
    description:
      "Browse community-funded quadratic funding rounds on VanGuard. Discover active, upcoming, and finalized grant rounds supporting projects on Stellar.",
    url: "https://vanguard.app/grants",
    siteName: "VanGuard",
    images: [{ url: "/assets/vanguard-03.png", width: 71, height: 71, alt: "VanGuard" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grant Rounds - VanGuard",
    description:
      "Browse community-funded quadratic funding rounds on VanGuard. Discover active, upcoming, and finalized grant rounds supporting projects on Stellar.",
    images: ["/assets/vanguard-03.png"],
    creator: "@vanguard",
  },
};

export default function GrantsPage() {
  return <GrantsPageClient />;
}

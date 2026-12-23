import type { Metadata } from "next";
import VerificationPageClient from "./VerificationPageClient";

export const metadata: Metadata = {
  title: "Project Verification - VanGuard",
  description:
    "Community-driven project verification on VanGuard. Vote on projects seeking Verified status and eligibility for quadratic funding matching on Stellar.",
  openGraph: {
    title: "Project Verification - VanGuard",
    description:
      "Community-driven project verification on VanGuard. Vote on projects seeking Verified status and eligibility for quadratic funding matching on Stellar.",
    url: "https://vanguard.app/verification",
    siteName: "VanGuard",
    images: [{ url: "/assets/vanguard-03.png", width: 71, height: 71, alt: "VanGuard" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Verification - VanGuard",
    description:
      "Community-driven project verification on VanGuard. Vote on projects seeking Verified status and eligibility for quadratic funding matching on Stellar.",
    images: ["/assets/vanguard-03.png"],
    creator: "@vanguard",
  },
};

export default function VerificationPage() {
  return <VerificationPageClient />;
}

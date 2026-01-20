/**
 * Leupold Landing Page - Homepage
 * Implementation strictly following Figma design and .cursorrules
 * 
 * Component Reuse:
 * - @/components/foundations/logo/leupold-logo-horizontal
 * - @/components/foundations/rating-badge
 * - @/components/foundations/social-icons
 * - @/components/base/buttons/button
 * - @/components/base/input/input
 * - @/components/base/checkbox/checkbox
 * - @/components/marketing/header-navigation/leupold-header
 * - @/components/marketing/footer/footer
 */

import type { Metadata } from "next";
import { LeupoldHeader } from "@/components/marketing/header-navigation/leupold-header";
import { Footer } from "@/components/marketing/footer/footer";

export const metadata: Metadata = {
    title: "Leupold — BE RELENTLESS",
    description: "Premium optics and gear for the relentless hunter. Exclusive access, insider content, and gear that keeps you ahead of the hunt.",
};

export default function HomePage() {
    return (
        <div className="flex size-full flex-col gap-[500px] md:gap-[720px] items-start bg-white">
            <LeupoldHeader className="flex w-full flex-col items-start" />
            
            {/* Main content area - 500px gap mobile, 720px gap desktop (per Figma) */}
            
            <Footer className="flex w-full flex-col items-start overflow-clip bg-[#0e0e0e]" />
        </div>
    );
}

/**
 * Leupold Logo - Horizontal Wordmark
 * Primary brand logo for header and footer usage
 * Extracted from Figma design system
 */

import { cx } from "@/utils/cx";

interface LeupoldLogoProps {
    className?: string;
    variant?: "white" | "gold";
}

export const LeupoldLogoHorizontal = ({ className, variant = "white" }: LeupoldLogoProps) => {
    // Both header and footer use the same gold logo asset (img15)
    // The logo has the circular emblem + LEUPOLD text in gold
    const logoSrc = "https://www.figma.com/api/mcp/asset/c98e83fd-e77f-4b6c-96a6-d59cdbdd7880";

    return (
        <div className={cx("relative w-full h-full", className)}>
            <img 
                src={logoSrc} 
                alt="Leupold" 
                className="block w-full h-full object-contain"
            />
        </div>
    );
};

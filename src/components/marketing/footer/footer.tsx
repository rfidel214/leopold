"use client";

import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { LeupoldLogoHorizontal } from "@/components/foundations/logo/leupold-logo-horizontal";
import { RatingBadge } from "@/components/foundations/rating-badge";
import { Facebook, Instagram, X, YouTube } from "@/components/foundations/social-icons";
import { MessageCircle01 } from "@untitledui/icons";
import { cx } from "@/utils/cx";

interface FooterLinkItem {
    label: string;
    href: string;
}

interface FooterLinkColumn {
    heading: string;
    links: FooterLinkItem[];
    hasDropdown?: boolean;
}

const companyLinks: FooterLinkColumn = {
    heading: "COMPANY",
    hasDropdown: true,
    links: [
        { label: "Careers", href: "#" },
        { label: "News", href: "#" },
        { label: "Our Story", href: "#" },
        { label: "Core Values", href: "#" },
        { label: "Virtual Factory Tour", href: "#" },
        { label: "The L&S Foundation", href: "#" },
        { label: "Legal", href: "#" },
        { label: "Terms & Privacy", href: "#" },
    ],
};

const communitiesLinks: FooterLinkColumn = {
    heading: "COMMUNITIES",
    hasDropdown: false,
    links: [
        { label: "Meet the Pro Team", href: "#" },
        { label: "Our Partners in Stewardship", href: "#" },
        { label: "Become a Core Insider", href: "#" },
        { label: "VIP Program", href: "#" },
    ],
};

const learnLinks: FooterLinkColumn = {
    heading: "LEARN",
    hasDropdown: true,
    links: [
        { label: "Articles", href: "#" },
        { label: "Videos Vault", href: "#" },
        { label: "Download Catalogs", href: "#" },
        { label: "Reticle Guide", href: "#" },
        { label: "Glossary", href: "#" },
        { label: "FAQs", href: "#" },
    ],
};

const supportLinks: FooterLinkColumn = {
    heading: "SUPPORT",
    hasDropdown: true,
    links: [
        { label: "Register Your Product", href: "#" },
        { label: "Find A Dealer", href: "#" },
        { label: "Troubleshooting", href: "#" },
        { label: "Service Request", href: "#" },
        { label: "Lifetime Guarantee", href: "#" },
        { label: "Return Policy", href: "#" },
        { label: "Promotions", href: "#" },
        { label: "Contact Us", href: "#" },
    ],
};

const FooterLinkColumn = ({ heading, links, hasDropdown }: FooterLinkColumn) => {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
                <div className="flex w-full items-center justify-center gap-2.5">
                    <div className="flex flex-1 items-center justify-center">
                        <p className="flex-1 text-sm font-semibold leading-5 text-white whitespace-pre-wrap">
                            {heading}
                        </p>
                    </div>
                    {hasDropdown && (
                        <div className="size-5 overflow-clip">
                            {/* Chevron icon placeholder - using existing icon from Untitled UI */}
                        </div>
                    )}
                </div>
                <div className="flex w-full flex-col gap-0">
                    {links.map((link) => (
                        <div key={link.label} className="flex gap-0 items-center">
                            <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center">
                                <p className="text-sm font-semibold leading-5 text-[#7f7c7a]">
                                    {link.label}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export const Footer = ({ className }: { className?: string }) => {
    return (
        <div className={cx("flex flex-col items-start", className)}>
            {/* Newsletter Section */}
            <div className="flex w-full flex-col gap-0 items-center border-b border-solid border-[#1b1a19] bg-[#252525] px-24 py-12">
                <div className="flex w-full max-w-[1280px] flex-col gap-0 items-start px-0">
                    <div className="flex w-full flex-wrap items-start justify-between gap-12">
                        {/* Heading and supporting text */}
                        <div className="flex min-w-[480px] max-w-[768px] flex-1 flex-col gap-4 items-start">
                            <p className="w-full text-[30px] leading-[38px] text-[#cdaf63] uppercase whitespace-pre-wrap" style={{ fontFamily: 'var(--font-display), "Inter", sans-serif', fontWeight: 900 }}>
                                BECOME A CORE INSIDER
                            </p>
                            <div className="w-full font-normal text-base leading-6 text-white">
                                <p className="leading-6 whitespace-pre-wrap">
                                    Exclusive access, insider content, and gear that keeps you ahead of the hunt.
                                </p>
                            </div>
                        </div>

                        {/* Email capture */}
                        <div className="flex flex-col gap-[13px] items-start">
                            <div className="flex w-[400px] gap-4 items-start justify-end">
                                <div className="flex flex-1 flex-col gap-1.5 items-start">
                                    <Input
                                        placeholder="Enter your email"
                                        className="w-full"
                                        wrapperClassName="w-full"
                                    />
                                </div>
                                <Button
                                    size="lg"
                                    className="bg-[#cdaf63] text-[#121212] font-semibold uppercase shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05),inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05)] rounded-[2px]"
                                >
                                    SUBSCRIBE
                                </Button>
                            </div>
                            <div className="flex w-full items-center justify-between">
                                <div className="flex flex-1 gap-2 items-center justify-end">
                                    <Checkbox />
                                    <div className="font-medium text-xs leading-[18px] text-white">
                                        <p className="leading-[18px] whitespace-pre-wrap">
                                            Yes, I agree to receive emails from Leupold
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer Section */}
            <div className="flex w-full flex-col gap-16 items-center pb-12 pt-16">
                <div className="flex w-full max-w-[1280px] flex-col gap-0 items-start px-8">
                    <div className="flex w-full flex-wrap items-start gap-x-16 gap-y-12">
                        {/* Logo and supporting text */}
                        <div className="flex h-[217px] min-w-[320px] max-w-[320px] flex-1 flex-col gap-8 items-start">
                            <div className="flex h-[55px] w-full items-start">
                                <div className="aspect-[390.57/82.19] flex-1 min-h-px min-w-px relative">
                                    <LeupoldLogoHorizontal 
                                        variant="gold"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col items-center justify-center">
                                <p className="w-full text-[48px] leading-[60px] tracking-[-0.96px] text-[#f1f1f1] whitespace-pre-wrap" style={{ fontFamily: 'var(--font-hero), "Brush Script MT", cursive', fontWeight: 400 }}>
                                    BE RELENTLESS
                                </p>
                            </div>
                            <div className="flex gap-6 items-center">
                                <YouTube size={24} className="text-[#7f7c7a]" />
                                <Instagram size={24} className="text-[#7f7c7a]" />
                                <Facebook size={24} className="text-[#7f7c7a]" />
                                <X size={24} className="text-[#7f7c7a]" />
                            </div>
                            <div className="flex items-center pr-[3.2px]">
                                <RatingBadge 
                                    rating={5}
                                    title="BEST IN CLASS"
                                    theme="light"
                                />
                            </div>
                        </div>

                        {/* Links Section */}
                        <div className="flex min-w-[800px] flex-1 gap-8 items-start">
                            {/* Column 1 */}
                            <div className="flex flex-1 flex-col gap-8 items-start">
                                <FooterLinkColumn {...companyLinks} />
                                <FooterLinkColumn {...communitiesLinks} />
                            </div>

                            {/* Column 2 */}
                            <div className="flex flex-1 flex-col gap-8 items-start">
                                <FooterLinkColumn {...learnLinks} />
                                <FooterLinkColumn {...supportLinks} />
                            </div>

                            {/* Contact Us Section */}
                            <div className="flex w-64 flex-col items-start">
                                <div className="flex w-full flex-col gap-8 items-start">
                                    <div className="flex w-full flex-col items-center justify-center">
                                        <div className="flex w-full flex-col gap-2.5 items-start justify-center">
                                            <div className="w-full font-semibold text-sm leading-5 text-white">
                                                <p className="leading-5 whitespace-pre-wrap">CONTACT US</p>
                                            </div>
                                            <div className="flex flex-col gap-0 items-start justify-center">
                                                <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                                    <div className="font-semibold text-xl leading-[30px] text-[#ceaf5a] whitespace-nowrap">
                                                        <p className="leading-[30px]">1-800-LEUPOLD</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                        <div className="font-semibold text-xl leading-[30px] text-[#ceaf5a] whitespace-nowrap">
                                            <p className="leading-[30px]">EMAIL US</p>
                                        </div>
                                    </div>

                                    <div className="flex w-full flex-col items-center justify-center">
                                        <div className="flex w-full flex-col gap-1 items-start justify-center">
                                            <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                                <div className="font-semibold text-xl leading-[30px] text-[#ceaf5a] whitespace-nowrap">
                                                    <p className="leading-[30px]">LIVE CHAT</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-1.5 items-center">
                                                <MessageCircle01 className="size-4 text-white" />
                                                <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                                    <div className="font-medium text-sm leading-5 text-white whitespace-nowrap">
                                                        <p className="leading-5">Online</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex w-full flex-col gap-4 items-start">
                                        <div className="flex w-full flex-col items-center justify-center">
                                            <div className="flex w-full flex-col gap-2.5 items-start justify-center">
                                                <p className="w-full font-semibold text-sm leading-5 text-white whitespace-pre-wrap">
                                                    CUSTOMER SERVICE HOURS
                                                </p>
                                                <div className="flex w-full flex-col gap-0 items-start">
                                                    <div className="flex gap-3 items-start">
                                                        <div className="flex gap-0 items-center">
                                                            <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                                                <div className="font-medium text-sm leading-5 text-[#7f7c7a] whitespace-nowrap">
                                                                    <p className="leading-5">7AM – 3:30PM PST</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 items-center">
                                                            <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                                                <div className="font-medium text-sm leading-5 text-[#7f7c7a] whitespace-nowrap">
                                                                    <p className="leading-5">MON-FRI</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex w-full flex-col items-center justify-center">
                                            <div className="flex w-full flex-col gap-2.5 items-start justify-center">
                                                <p className="w-full font-semibold text-sm leading-5 text-white whitespace-pre-wrap">
                                                    TECHNICAL SERVICE HOURS
                                                </p>
                                                <div className="flex w-full flex-col gap-0 items-start">
                                                    <div className="flex gap-2 items-start">
                                                        <div className="flex gap-0 items-center">
                                                            <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                                                <div className="font-medium text-sm leading-5 text-[#7f7c7a] whitespace-nowrap">
                                                                    <p className="leading-5">7AM – 4:30PM PST</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex gap-2 items-center">
                                                            <div className="flex min-h-[42px] overflow-clip gap-1.5 items-center justify-center border-b border-black border-solid">
                                                                <div className="font-medium text-sm leading-5 text-[#7f7c7a] whitespace-nowrap">
                                                                    <p className="leading-5">MON-FRI</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="flex w-full max-w-[1280px] flex-col gap-0 items-start px-8">
                    <div className="flex w-full flex-wrap items-center justify-between gap-6 border-t border-solid border-[#1b1a19] pt-8">
                        <div className="font-normal text-base text-white whitespace-nowrap">
                            <p className="text-base">
                                <span className="leading-6">©</span>
                                <span className="leading-6">2025 LEUPOLD & STEVENS, INC.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

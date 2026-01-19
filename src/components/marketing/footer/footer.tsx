"use client";

import { useState } from "react";
import { Button } from "@/components/base/buttons/button";
import { Input } from "@/components/base/input/input";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { LeupoldLogoHorizontal } from "@/components/foundations/logo/leupold-logo-horizontal";
import { RatingBadge } from "@/components/foundations/rating-badge";
import { Facebook, Instagram, X, YouTube } from "@/components/foundations/social-icons";
import { MessageCircle01, ChevronDown } from "@untitledui/icons";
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
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex flex-col gap-4 md:gap-8 w-full md:w-auto">
            <div className="flex flex-col gap-4">
                {/* Mobile: Clickable accordion header, Desktop: Static heading */}
                <button 
                    className="flex md:hidden w-full items-center justify-between gap-2.5"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <p className="flex-1 text-sm font-semibold leading-5 text-white text-left whitespace-pre-wrap">
                        {heading}
                    </p>
                    <ChevronDown className={cx(
                        "size-5 text-white transition-transform duration-200",
                        isOpen && "rotate-180"
                    )} />
                </button>
                
                {/* Desktop: Always show heading */}
                <div className="hidden md:flex w-full items-center justify-center gap-2.5">
                    <div className="flex flex-1 items-center justify-center">
                        <p className="flex-1 text-sm font-semibold leading-5 text-white whitespace-pre-wrap">
                            {heading}
                        </p>
                    </div>
                </div>

                {/* Links - Hidden on mobile unless accordion is open */}
                <div className={cx(
                    "flex-col gap-0",
                    "md:flex", // Always show on desktop
                    isOpen ? "flex" : "hidden md:flex" // Toggle on mobile
                )}>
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
            <div className="flex w-full flex-col gap-0 items-center border-b border-solid border-[#1b1a19] bg-[#252525] px-4 md:px-24 py-10 md:py-12">
                <div className="flex w-full max-w-[1280px] flex-col gap-0 items-start px-0">
                    <div className="flex w-full flex-col md:flex-row flex-wrap items-start md:justify-between gap-8 md:gap-12">
                        {/* Heading and supporting text */}
                        <div className="flex w-full md:min-w-[480px] md:max-w-[768px] md:flex-1 flex-col gap-2 md:gap-4 items-start">
                            <p className="w-full text-xl md:text-[30px] leading-7 md:leading-[38px] text-[#cdaf63] uppercase whitespace-pre-wrap" style={{ fontFamily: 'var(--font-display), "Inter", sans-serif', fontWeight: 900 }}>
                                BECOME A CORE INSIDER
                            </p>
                            <div className="w-full font-normal text-base leading-6 text-white">
                                <p className="leading-6 whitespace-pre-wrap">
                                    Exclusive access, insider content, and gear that keeps you ahead of the hunt.
                                </p>
                            </div>
                        </div>

                        {/* Email capture */}
                        <div className="flex flex-col gap-4 md:gap-[13px] items-start w-full md:w-auto">
                            <div className="flex flex-col md:flex-row w-full md:w-[400px] gap-4 items-start md:justify-end">
                                <div className="flex flex-1 w-full flex-col gap-1.5 items-start">
                                    <Input
                                        placeholder="Enter your email"
                                        className="w-full"
                                        wrapperClassName="w-full"
                                    />
                                </div>
                                <Button
                                    size="lg"
                                    className="w-full md:w-auto bg-[#cdaf63] text-[#121212] font-semibold uppercase shadow-[0px_1px_2px_0px_rgba(10,13,18,0.05),inset_0px_0px_0px_1px_rgba(10,13,18,0.18),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05)] rounded-[2px]"
                                >
                                    SUBSCRIBE
                                </Button>
                            </div>
                            <div className="flex w-full items-center justify-start md:justify-between">
                                <div className="flex flex-1 gap-2 items-center md:justify-end">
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
            <div className="flex w-full flex-col gap-12 md:gap-16 items-center pb-12 pt-12 md:pt-16">
                <div className="flex w-full max-w-[1280px] flex-col gap-0 items-start md:items-start px-4 md:px-8">
                    <div className="flex w-full flex-col md:flex-row flex-wrap items-start md:items-start gap-y-12 md:gap-x-16 md:gap-y-12">
                        {/* Logo and supporting text */}
                        <div className="flex w-full md:h-[217px] md:min-w-[320px] md:max-w-[320px] md:flex-1 flex-col gap-4 md:gap-8 items-center md:items-start">
                            <div className="flex h-[72px] md:h-[55px] w-full items-center md:items-start justify-center md:justify-start">
                                <div className="aspect-[390.57/82.19] flex-1 max-w-[320px] md:max-w-none min-h-px min-w-px relative">
                                    <LeupoldLogoHorizontal 
                                        variant="gold"
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>
                            <div className="flex w-full flex-col items-center md:items-center justify-center pb-3 md:pb-0">
                                {/* BE RELENTLESS - Use vector image for mobile, text for desktop */}
                                <img 
                                    src="https://www.figma.com/api/mcp/asset/6e19636c-45c1-4ab4-a3c6-4595a8748e18"
                                    alt="BE RELENTLESS"
                                    className="h-[30.446px] w-[184px] md:hidden object-contain"
                                />
                                <p className="hidden md:block w-full text-[48px] leading-[60px] tracking-[-0.96px] text-[#f1f1f1] whitespace-pre-wrap" style={{ fontFamily: 'var(--font-hero), "Brush Script MT", cursive', fontWeight: 400 }}>
                                    BE RELENTLESS
                                </p>
                            </div>
                            <div className="flex gap-6 items-center justify-center md:justify-start w-full">
                                <YouTube size={24} className="text-[#7f7c7a]" />
                                <Instagram size={24} className="text-[#7f7c7a]" />
                                <Facebook size={24} className="text-[#7f7c7a]" />
                                <X size={24} className="text-[#7f7c7a]" />
                            </div>
                            <div className="hidden md:flex items-center pr-[3.2px]">
                                <RatingBadge 
                                    rating={5}
                                    title="BEST IN CLASS"
                                    theme="light"
                                />
                            </div>
                        </div>

                        {/* Links Section - Stacked on mobile, side-by-side on desktop */}
                        <div className="flex w-full md:min-w-[800px] md:flex-1 flex-col md:flex-row gap-8 items-start">
                            {/* Mobile: All sections stacked */}
                            <div className="flex md:hidden w-full flex-col gap-8 items-start">
                                <FooterLinkColumn {...companyLinks} />
                                <FooterLinkColumn {...communitiesLinks} />
                                <FooterLinkColumn {...learnLinks} />
                                <FooterLinkColumn {...supportLinks} />
                            </div>

                            {/* Desktop: Two columns */}
                            <div className="hidden md:flex flex-1 flex-col gap-8 items-start">
                                <FooterLinkColumn {...companyLinks} />
                                <FooterLinkColumn {...communitiesLinks} />
                            </div>

                            <div className="hidden md:flex flex-1 flex-col gap-8 items-start">
                                <FooterLinkColumn {...learnLinks} />
                                <FooterLinkColumn {...supportLinks} />
                            </div>

                            {/* Contact Us Section - Full width on mobile, sidebar on desktop */}
                            <div className="flex w-full md:w-64 flex-col items-start">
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
                <div className="flex w-full max-w-[1280px] flex-col gap-0 items-start px-4 md:px-8">
                    <div className="flex w-full flex-col md:flex-row flex-wrap items-center justify-center md:justify-between gap-6 border-t border-solid border-[#1b1a19] pt-8">
                        <div className="font-normal text-sm md:text-base text-white text-center md:text-left whitespace-pre-wrap md:whitespace-nowrap">
                            <p className="text-sm md:text-base">
                                <span className="leading-5 md:leading-6">©2025 LEUPOLD & STEVENS, INC.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

"use client";

import { useState } from "react";
import { ChevronDown, SearchSm, ShoppingCart02, User01, Menu01, X } from "@untitledui/icons";
import { Button as AriaButton } from "react-aria-components";
import { LeupoldLogoHorizontal } from "@/components/foundations/logo/leupold-logo-horizontal";
import { cx } from "@/utils/cx";

interface NavItem {
    label: string;
    href?: string;
}

const navItems: NavItem[] = [
    { label: "SHOP", href: "#" },
    { label: "OPTICS", href: "#" },
    { label: "PRO GEAR", href: "#" },
    { label: "EXPLORE", href: "#" },
    { label: "SUPPORT", href: "#" },
];

const PromoBar = () => {
    return (
        <div className="hidden md:flex h-8 w-full items-center justify-between overflow-clip bg-black px-[217px]">
            <div className="flex h-8 w-[1440px] flex-col items-center justify-between">
                <div className="flex overflow-clip gap-0.5 items-center justify-center rounded-lg px-1.5 py-1">
                    <div className="flex items-center justify-center px-0.5">
                        <div className="font-medium text-xs leading-[18px] text-white whitespace-nowrap">
                            <p className="leading-[18px]">SAVE $100 ON SELECT VX-3HD RIFLESCOPES</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MicroNav = () => {
    return <div className="hidden md:block h-2 w-[1440px] bg-[#cdaf63]" />;
};

export const LeupoldHeader = ({ className }: { className?: string }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className={cx("flex w-full flex-col items-start", className)}>
            <PromoBar />
            <MicroNav />
            
            {/* Main Header */}
            <div className="relative w-full bg-black border-b-[3px] md:border-b-0 border-[#cdaf63]">
                <div className="flex h-[72px] md:h-20 w-full items-center justify-center">
                    <div className="flex w-full max-w-[1280px] gap-3 md:gap-4 items-center px-4 md:px-0">
                        {/* Logo */}
                        <div className="flex w-[139px] md:w-[360px] items-start">
                            <div className="h-[29px] w-[139px]">
                                <LeupoldLogoHorizontal 
                                    variant="white"
                                    className="size-full"
                                />
                            </div>
                        </div>

                        {/* Desktop Navigation - Hidden on mobile */}
                        <div className="hidden md:flex flex-1 gap-0.5 items-center">
                            {navItems.map((item) => (
                                <div 
                                    key={item.label}
                                    className="flex overflow-clip gap-0.5 items-center justify-center rounded-lg px-1.5 py-1"
                                >
                                    <div className="flex items-center justify-center px-0.5">
                                        <p className="font-semibold text-base leading-6 text-white uppercase">
                                            {item.label}
                                        </p>
                                    </div>
                                    <div className="size-4 overflow-clip">
                                        <ChevronDown className="size-4 text-[#7d7b79]" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Utility Icons */}
                        <div className="flex items-center gap-0 md:gap-0 ml-auto">
                            <button className="flex items-center justify-center p-3 rounded">
                                <SearchSm className="size-5 text-white" />
                            </button>
                            <button className="flex items-center justify-center p-3 rounded">
                                <ShoppingCart02 className="size-5 text-white" />
                            </button>
                            <button className="flex items-center justify-center p-3 rounded">
                                <User01 className="size-5 text-white" />
                            </button>
                            
                            {/* Mobile Menu Toggle */}
                            <button 
                                className="flex md:hidden items-center justify-center p-2 rounded-lg"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? (
                                    <X className="size-6 text-white" />
                                ) : (
                                    <Menu01 className="size-6 text-white" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu - Shown when hamburger is clicked */}
                {mobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 right-0 bg-black border-t border-[#cdaf63] z-50">
                        <nav className="flex flex-col py-4 px-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="flex items-center justify-between py-3 text-white font-semibold text-base uppercase border-b border-gray-800 last:border-b-0"
                                >
                                    {item.label}
                                    <ChevronDown className="size-4 text-[#7d7b79]" />
                                </a>
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </div>
    );
};

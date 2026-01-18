"use client";

import { ChevronDown, SearchSm, ShoppingCart02, User01 } from "@untitledui/icons";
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
        <div className="flex h-8 w-full items-center justify-between overflow-clip bg-black px-[217px]">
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
    return <div className="h-2 w-[1440px] bg-[#cdaf63]" />;
};

export const LeupoldHeader = ({ className }: { className?: string }) => {
    return (
        <div className={cx("flex w-full flex-col items-start", className)}>
            <PromoBar />
            <MicroNav />
            
            {/* Main Header */}
            <button className="block h-20 w-[1440px] cursor-pointer">
                <div className="absolute left-0 right-0 top-0 flex h-20 flex-col items-center justify-center bg-black">
                    <div className="flex w-full max-w-[1280px] gap-4 items-center px-0">
                        <div className="flex flex-1 gap-5 items-center">
                            {/* Logo */}
                            <div className="flex w-[360px] items-start">
                                <div className="h-[29px] w-[139px]">
                                    <LeupoldLogoHorizontal 
                                        variant="white"
                                        className="size-full"
                                    />
                                </div>
                            </div>

                            {/* Navigation */}
                            <div className="flex gap-0.5 items-center">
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
                        </div>

                        {/* Utility Icons */}
                        <div className="flex overflow-clip items-center justify-center rounded p-3">
                            <SearchSm className="size-5 text-white" />
                        </div>
                        <div className="flex overflow-clip items-center justify-center rounded p-3">
                            <ShoppingCart02 className="size-5 text-white" />
                        </div>
                        <div className="flex overflow-clip items-center justify-center rounded p-3">
                            <User01 className="size-5 text-white" />
                        </div>
                    </div>
                </div>
            </button>
        </div>
    );
};

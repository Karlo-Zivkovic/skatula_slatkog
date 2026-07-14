"use client";

import { useCart } from "@/lib/cart-context";
import { Link, usePathname } from "@/i18n/navigation";

export default function CartBadge({ light }: { light?: boolean }) {
  const { totalItems } = useCart();
  const pathname = usePathname();

  return (
    <Link
      href={pathname === '/' ? '/upit' : { pathname: '/upit', query: { from: pathname } }}
      className={`relative flex items-center transition-colors ${
        light ? "text-white/90 hover:text-white" : "text-brown-mid hover:text-gold"
      }`}
      aria-label="Upit"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
          {totalItems > 9 ? "9+" : totalItems}
        </span>
      )}
    </Link>
  );
}

import Link from "next/link";
import { Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumb({
  items,
  className = "mb-6",
}: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-[12px] font-mono uppercase tracking-[0.16em] text-deep-graphite/60">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isHome = index === 0 && item.href === "/";

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-2 min-w-0"
            >
              {index > 0 && (
                <span aria-hidden="true" className="text-deep-graphite/35 select-none">
                  /
                </span>
              )}

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 py-0.5 hover:text-deep-graphite transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-graphite"
                >
                  {isHome && (
                    <Home
                      className="w-3 h-3 shrink-0 -mt-[1px]"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className="text-deep-graphite/90 font-medium truncate max-w-[220px] sm:max-w-[380px]"
                  title={item.label}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

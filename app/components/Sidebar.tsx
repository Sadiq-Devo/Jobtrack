import Link from "next/link";
import LogoutButton from "./LogoutButton";

const navigation = [
  {
    label: "Dashboard",
    href: "/",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </>
    ),
  },
  {
    label: "Applications",
    href: "/applications",
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 3.5h8M8 9h8M8 13h8M8 17h5" />
      </>
    ),
  },
  {
    label: "Follow-ups",
    href: "/follow-ups",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    label: "Settings",
    href: "/settings",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1 1.1.9-1.1 1.9-1.4-.5a8 8 0 0 1-1.6.9l-.3 1.5h-2.2l-.4-1.5a8 8 0 0 1-1.6-.9l-1.4.5-1.1-1.9 1.1-.9a8 8 0 0 1 0-1.9l-1.1-.9 1.1-1.9 1.4.5a8 8 0 0 1 1.6-.9l.4-1.5h2.2l.3 1.5a8 8 0 0 1 1.6.9l1.4-.5 1.1 1.9-1.1.9a8 8 0 0 1-.1 1.9Z" transform="translate(-1 -1)" />
      </>
    ),
  },
];

type SidebarProps = {
  activePath?: string;
};

export default function Sidebar({ activePath = "/" }: SidebarProps) {
  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white px-4 py-4 sm:px-6 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
      <Link href="/" className="mb-4 flex items-center gap-3 rounded-md px-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600 lg:mb-10">
        <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-lg font-bold text-white">
          J
        </span>
        <span className="text-xl font-semibold tracking-tight text-slate-900">JobTrack</span>
      </Link>

      <nav aria-label="Main navigation">
        <ul className="grid grid-cols-2 gap-1 lg:flex lg:flex-col lg:space-y-1">
          {navigation.map(({ label, href, icon }) => {
            const active = href === activePath;

            return (
              <li key={label}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 w-full items-center gap-2 whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:gap-3 ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <svg aria-hidden="true" className="size-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {icon}
                  </svg>
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <LogoutButton />
    </aside>
  );
}

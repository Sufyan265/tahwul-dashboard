'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', href: '/', icon: 'dashboard' },
  { id: 'perspectives', label: 'Perspectives', href: '/perspectives', icon: 'perspectives' },
  { id: 'tasks', label: 'Tasks', href: '/tasks', icon: 'tasks' },
  { id: 'documents', label: 'Documents', href: '/documents', icon: 'documents' },
  { id: 'reports', label: 'Reports', href: '/reports', icon: 'reports' },
  { id: 'users-roles', label: 'Users & Roles', href: '/users-roles', icon: 'users' },
];

const icons: Record<string, React.ReactNode> = {
  dashboard: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="11" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="1" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <rect x="11" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  perspectives: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="9" cy="9" r="3" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  tasks: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 9L8 12L13 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  documents: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M4 2H11L14 5V16H4V2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M11 2V5H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="6" y1="9" x2="12" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="6" y1="12" x2="10" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  reports: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 12V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M9 12V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M13 12V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  users: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M3 16C3 13 5.5 11 9 11C12.5 11 15 13 15 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
};

export function Sidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <aside className="w-[200px] min-h-screen bg-[#1A3A5C] flex flex-col">
      {/* Logo */}
      <div className="h-14 flex items-center px-4 gap-2">
        {/* <div className="w-7 h-7 rounded bg-gradient-to-br from-red-500 to-orange-400 flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="white">
            <path d="M7 0L14 7L7 14L0 7L7 0Z"/>
          </svg>
        </div>
        <span className="text-white font-semibold text-sm tracking-wide">TAHWUL</span> */}
        <Image src="/logo.png" alt="Tahwul Logo" width={120} height={32} className="object-contain" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2">
        <ul className="space-y-0.5">
          {navigationItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-[13px] ${
                    active
                      ? 'bg-[#2B5278] text-white'
                      : 'text-[#8BA4BC] hover:bg-[#2B5278]/50 hover:text-white'
                  }`}
                >
                  <span className="w-[18px] h-[18px] flex items-center justify-center">
                    {icons[item.icon]}
                  </span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

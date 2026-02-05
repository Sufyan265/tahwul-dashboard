'use client';

import { Input } from '@/components/ui/input';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
  return (
    <header className="h-14 bg-white border-b border-[#E5E9EF] flex items-center justify-between px-6">
      {/* Search Bar */}
      <div className="relative">
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 16 16" 
          fill="none" 
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
        >
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <Input 
          placeholder="Search" 
          className="w-[240px] h-9 pl-9 pr-4 bg-[#F8FAFC] border-[#E5E9EF] rounded-lg text-sm placeholder:text-[#9CA3AF]"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* User Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-[#F8FAFC] transition-colors">
              <div className="w-8 h-8 rounded-full bg-[#1A3A5C] flex items-center justify-center">
                <span className="text-white text-xs font-medium">M</span>
              </div>
              <span className="text-sm font-medium text-[#1F2937]">Mohamed</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[#6B7280]">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem className="text-red-600">Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

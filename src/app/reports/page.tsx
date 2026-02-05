import { Header } from '@/components/layout';

export default function ReportsPage() {
  return (
    <>
      <Header />
      <div className="flex-1 p-6 overflow-auto">
        <div className="bg-white rounded-[10px] border border-[#E0E8ED] p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-[#F5F8FA] rounded-full flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-[#8597A8]">
              <rect x="5" y="4" width="22" height="24" rx="3" stroke="currentColor" strokeWidth="2"/>
              <line x1="10" y1="10" x2="22" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="10" y1="16" x2="22" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="10" y1="22" x2="16" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-[#17181C] mb-2">Reports</h2>
          <p className="text-[#8597A8] text-sm max-w-md mx-auto">
            Generate and view comprehensive reports on audit activities, progress tracking, 
            and compliance status across all departments.
          </p>
        </div>
      </div>
    </>
  );
}

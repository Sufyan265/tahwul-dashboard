import { Header } from '@/components/layout';

export default function PerspectivesPage() {
  return (
    <>
      <Header />
      <div className="flex-1 p-6 overflow-auto">
        <div className="bg-white rounded-[10px] border border-[#E0E8ED] p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-[#F5F8FA] rounded-full flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-[#8597A8]">
              <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="2"/>
              <circle cx="16" cy="16" r="5" fill="currentColor"/>
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-[#17181C] mb-2">Perspectives</h2>
          <p className="text-[#8597A8] text-sm max-w-md mx-auto">
            View and analyze data from different perspectives. This feature allows you to 
            organize and visualize information based on various viewpoints.
          </p>
        </div>
      </div>
    </>
  );
}

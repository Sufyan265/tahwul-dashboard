import { Header } from '@/components/layout';

export default function DocumentsPage() {
  const documents = [
    { id: '1', name: 'Strategy_Compliance_Final.pdf', type: 'PDF', size: '2.4 MB', date: '2025-01-30', status: 'approved' },
    { id: '2', name: 'Q4_Budget_Review.xlsx', type: 'Excel', size: '1.2 MB', date: '2025-01-28', status: 'pending' },
    { id: '3', name: 'Digital_Roadmap.pdf', type: 'PDF', size: '5.1 MB', date: '2025-01-25', status: 'approved' },
    { id: '4', name: 'IT_Infrastructure_Report.docx', type: 'Word', size: '890 KB', date: '2025-01-20', status: 'review' },
  ];

  return (
    <>
      <Header />
      <div className="flex-1 overflow-auto bg-[#F8FAFC] p-5">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-lg font-semibold text-[#1F2937]">Documents</h1>
          <button className="px-4 py-2 bg-[#1A3A5C] text-white text-xs rounded-lg hover:bg-[#1A3A5C]/90">
            + Upload Document
          </button>
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-4 gap-4">
          {documents.map((doc) => (
            <div key={doc.id} className="bg-white rounded-lg border border-[#E5E9EF] p-4 hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] flex items-center justify-center mb-3">
                <FileIcon type={doc.type} />
              </div>
              <h3 className="text-xs font-medium text-[#1F2937] mb-1 truncate">{doc.name}</h3>
              <p className="text-[10px] text-[#6B7280] mb-2">{doc.size} • {doc.date}</p>
              <StatusBadge status={doc.status} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function FileIcon({ type }: { type: string }) {
  const colors: Record<string, string> = {
    'PDF': 'text-[#EF4444]',
    'Excel': 'text-[#22C55E]',
    'Word': 'text-[#3B82F6]',
  };
  
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={colors[type] || 'text-[#6B7280]'}>
      <path d="M4 2H12L16 6V18H4V2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M12 2V6H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    'approved': 'bg-[#22C55E]/10 text-[#22C55E]',
    'pending': 'bg-[#F59E0B]/10 text-[#F59E0B]',
    'review': 'bg-[#3B82F6]/10 text-[#3B82F6]',
  };
  
  return (
    <span className={`px-2 py-0.5 rounded text-[9px] font-medium ${styles[status] || 'bg-[#9CA3AF]/10 text-[#9CA3AF]'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

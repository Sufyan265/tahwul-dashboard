import { Header } from '@/components/layout';
import Link from 'next/link';

export default function TasksPage() {
  const tasks = [
    { id: '1', title: 'Digital Transformation Strategy Funding', category: 'Strategy', status: 'in-progress', progress: 75 },
    { id: '2', title: 'IT Infrastructure Upgrade', category: 'Information Technology', status: 'pending', progress: 30 },
    { id: '3', title: 'Business Continuity Planning', category: 'Business Continuity', status: 'completed', progress: 100 },
    { id: '4', title: 'User Experience Review', category: 'Beneficiary Centralization', status: 'in-progress', progress: 60 },
  ];

  return (
    <>
      <Header />
      <div className="flex-1 overflow-auto bg-[#F8FAFC] p-5">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-lg font-semibold text-[#1F2937]">Tasks</h1>
          <button className="px-4 py-2 bg-[#1A3A5C] text-white text-xs rounded-lg hover:bg-[#1A3A5C]/90">
            + New Task
          </button>
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-lg border border-[#E5E9EF] overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-[#F8FAFC]">
              <tr>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Task Name</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Category</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Status</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Progress</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-t border-[#E5E9EF] hover:bg-[#F8FAFC]/50">
                  <td className="py-3 px-4">
                    <Link href={`/details/${task.id}`} className="text-[#1F2937] font-medium hover:text-[#3B82F6]">
                      {task.title}
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-[#6B7280]">{task.category}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={task.status} />
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 bg-[#E5E9EF] rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            task.progress >= 80 ? 'bg-[#22C55E]' :
                            task.progress >= 50 ? 'bg-[#F59E0B]' : 'bg-[#3B82F6]'
                          }`}
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                      <span className="text-[#6B7280]">{task.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <Link href={`/details/${task.id}`} className="text-[#3B82F6] hover:underline">
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function StatusBadge({ status }: { status: string }) {
  const statusStyles: Record<string, string> = {
    'pending': 'bg-[#F59E0B]/10 text-[#F59E0B]',
    'in-progress': 'bg-[#3B82F6]/10 text-[#3B82F6]',
    'completed': 'bg-[#22C55E]/10 text-[#22C55E]',
  };
  
  const labels: Record<string, string> = {
    'pending': 'Pending',
    'in-progress': 'In Progress',
    'completed': 'Completed',
  };
  
  return (
    <span className={`px-2 py-1 rounded text-[10px] font-medium ${statusStyles[status] || 'bg-[#9CA3AF]/10 text-[#9CA3AF]'}`}>
      {labels[status] || status}
    </span>
  );
}

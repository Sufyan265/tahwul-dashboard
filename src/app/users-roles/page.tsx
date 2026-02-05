import { Header } from '@/components/layout';

export default function UsersRolesPage() {
  const users = [
    { id: '1', name: 'Ahmed Al-Ali', email: 'ahmed@tahwul.gov', role: 'Admin', department: 'Strategy', status: 'active' },
    { id: '2', name: 'Sarah Al-Khaled', email: 'sarah@tahwul.gov', role: 'Manager', department: 'IT', status: 'active' },
    { id: '3', name: 'Mohammad Al-Mansour', email: 'mohammad@tahwul.gov', role: 'Analyst', department: 'Operations', status: 'active' },
    { id: '4', name: 'Noora Al-Rashid', email: 'noora@tahwul.gov', role: 'Manager', department: 'Compliance', status: 'inactive' },
  ];

  return (
    <>
      <Header />
      <div className="flex-1 overflow-auto bg-[#F8FAFC] p-5">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-lg font-semibold text-[#1F2937]">Users & Roles</h1>
          <button className="px-4 py-2 bg-[#1A3A5C] text-white text-xs rounded-lg hover:bg-[#1A3A5C]/90">
            + Add User
          </button>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg border border-[#E5E9EF] overflow-hidden">
          <table className="w-full text-xs">
            <thead className="bg-[#F8FAFC]">
              <tr>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">User</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Email</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Role</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Department</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Status</th>
                <th className="py-3 px-4 text-left font-medium text-[#6B7280]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t border-[#E5E9EF] hover:bg-[#F8FAFC]/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#1A3A5C] flex items-center justify-center text-white text-[10px] font-medium">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-[#1F2937] font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#6B7280]">{user.email}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 bg-[#F8FAFC] text-[#1F2937] rounded text-[10px] font-medium">
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#6B7280]">{user.department}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                      user.status === 'active' ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#9CA3AF]/10 text-[#9CA3AF]'
                    }`}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-[#3B82F6] hover:underline mr-3">Edit</button>
                    <button className="text-[#EF4444] hover:underline">Delete</button>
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

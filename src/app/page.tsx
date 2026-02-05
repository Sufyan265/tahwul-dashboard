import { Header } from '@/components/layout';
import dashboardData from '@/data/dashboard.json';

export default function DashboardPage() {
  return (
    <>
      <Header />
      <div className="flex-1 p-5 overflow-auto bg-[#F8FAFC]">
        {/* Project Timeline Section */}
        <div className="bg-white rounded-lg border border-[#E5E9EF] p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#1F2937]">Project Timeline</h2>
            <select className="h-8 px-3 bg-white border border-[#E5E9EF] rounded text-xs text-[#1F2937]">
              <option>{dashboardData.timeline.year}</option>
            </select>
          </div>
          <Timeline milestones={dashboardData.timeline.milestones} />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-6 gap-4 mb-5">
          {dashboardData.stats.map((stat, idx) => (
            <StatCard key={idx} value={stat.value} label={stat.label} icon={stat.icon} />
          ))}
        </div>

        {/* Progress Status Section */}
        <div className="bg-white rounded-lg border border-[#E5E9EF] p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#1F2937]">Progress Status</h2>
            <div className="flex items-center gap-4 text-[10px]">
              <LegendItem color="bg-[#9CA3AF]" label="Not Started" />
              <LegendItem color="bg-[#22C55E]" label="In Progress" />
              <LegendItem color="bg-[#10B981]" label="Completed" />
              <LegendItem color="bg-[#F59E0B]" label="Partially Uploaded" />
              <LegendItem color="bg-[#22C55E]" label="Fully Uploaded" filled />
              <LegendItem color="bg-[#EF4444]" label="Delayed" />
            </div>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {dashboardData.progressCategories.slice(0, 10).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>

        {/* Bottom Section - 3 Columns */}
        <div className="grid grid-cols-3 gap-5 mb-5">
          {/* Overall Compliance Score */}
          <div className="bg-white rounded-lg border border-[#E5E9EF] p-5">
            <h3 className="text-sm font-semibold text-[#1F2937] mb-4">Overall Compliance Score</h3>
            <div className="flex items-center justify-center">
              <CircularProgress 
                percentage={dashboardData.complianceScore.percentage} 
                label={dashboardData.complianceScore.label}
                color="#EF4444"
              />
            </div>
          </div>

          {/* Top Performing Leaders */}
          <div className="bg-white rounded-lg border border-[#E5E9EF] p-5">
            <h3 className="text-sm font-semibold text-[#1F2937] mb-4">Top Performing Perspective Leaders</h3>
            <div className="space-y-3">
              {dashboardData.topLeaders.map((leader, idx) => (
                <LeaderItem key={idx} leader={leader} />
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-lg border border-[#E5E9EF] p-5">
            <h3 className="text-sm font-semibold text-[#1F2937] mb-4">Recent Activities</h3>
            <div className="space-y-3">
              {dashboardData.recentActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row - Performance Chart and Audit */}
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 bg-white rounded-lg border border-[#E5E9EF] p-5">
            <h3 className="text-sm font-semibold text-[#1F2937] mb-4">12-Month Performance</h3>
            <BarChart data={dashboardData.monthlyPerformance} />
          </div>
          <div className="bg-white rounded-lg border border-[#E5E9EF] p-5">
            <h3 className="text-sm font-semibold text-[#1F2937] mb-4">Audit Readiness</h3>
            <div className="flex flex-col items-center">
              <CircularProgress 
                percentage={dashboardData.auditReadiness.percentage} 
                label="Readiness Level"
                color="#22C55E"
              />
              <div className="flex gap-8 mt-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-[#1F2937]">{dashboardData.auditReadiness.overdueStats}</p>
                  <p className="text-[10px] text-[#6B7280]">Overdue Stats</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-[#1F2937]">{dashboardData.auditReadiness.missingEvidence}</p>
                  <p className="text-[10px] text-[#6B7280]">Missing Evidence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Timeline Component
function Timeline({ milestones }: { milestones: typeof dashboardData.timeline.milestones }) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        {milestones.map((milestone, idx) => (
          <div key={idx} className="flex flex-col items-center flex-1">
            <div className={`w-3 h-3 rounded-full ${
              milestone.status === 'completed' ? 'bg-[#22C55E]' :
              milestone.status === 'in-progress' ? 'bg-[#F59E0B]' : 'bg-[#EF4444]'
            }`} />
            <p className="text-[10px] text-[#6B7280] mt-1">{milestone.date}</p>
            <p className="text-[10px] text-[#1F2937] font-medium">{milestone.label}</p>
          </div>
        ))}
      </div>
      <div className="absolute top-1.5 left-0 right-0 h-0.5 bg-[#E5E9EF] -z-10" />
      <div className="absolute top-1.5 left-0 w-1/3 h-0.5 bg-[#22C55E] -z-10" />
    </div>
  );
}

// Stat Card Component
function StatCard({ value, label, icon }: { value: string; label: string; icon: string }) {
  const iconColor = icon === 'progress' ? 'text-[#EF4444]' : 'text-[#6B7280]';
  return (
    <div className="bg-white rounded-lg border border-[#E5E9EF] p-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-xl font-bold text-[#1F2937]">{value}</span>
        <span className={iconColor}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </span>
      </div>
      <p className="text-[10px] text-[#6B7280]">{label}</p>
    </div>
  );
}

// Legend Item
function LegendItem({ color, label, filled }: { color: string; label: string; filled?: boolean }) {
  return (
    <div className="flex items-center gap-1">
      <div className={`w-2 h-2 rounded-full ${color} ${filled ? '' : 'border border-current'}`} />
      <span className="text-[#6B7280]">{label}</span>
    </div>
  );
}

// Category Card
interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    percentage: number;
    items: { name: string; statuses: number[] }[];
  };
}

function CategoryCard({ category }: CategoryCardProps) {
  const percentageColor = category.percentage >= 80 ? 'text-[#22C55E]' : 
                          category.percentage >= 50 ? 'text-[#F59E0B]' : 'text-[#EF4444]';
  return (
    <div className="bg-[#1A3A5C] rounded-lg p-3 text-white">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-[10px] font-medium leading-tight">{category.name}</h4>
        <span className={`text-[10px] font-bold ${percentageColor}`}>{category.percentage.toFixed(2)}%</span>
      </div>
      <div className="space-y-2">
        {category.items.map((item, idx) => (
          <div key={idx}>
            <p className="text-[8px] text-[#9CA3AF] mb-1">{item.name}</p>
            <div className="flex gap-1">
              {item.statuses.map((status, sIdx) => (
                <StatusDot key={sIdx} status={status} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Status Dot
function StatusDot({ status }: { status: number }) {
  const colors = ['bg-[#9CA3AF]', 'bg-[#22C55E]', 'bg-[#F59E0B]', 'bg-[#EF4444]', 'bg-[#10B981]', 'bg-[#3B82F6]'];
  return (
    <div className={`w-4 h-4 rounded-full ${colors[status] || colors[0]} flex items-center justify-center text-[8px] text-white font-medium`}>
      {status}
    </div>
  );
}

// Circular Progress
function CircularProgress({ percentage, label, color }: { percentage: number; label: string; color: string }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative flex flex-col items-center">
      <svg width="120" height="120" className="-rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#E5E9EF" strokeWidth="8" />
        <circle 
          cx="60" cy="60" r={radius} fill="none" 
          stroke={color} strokeWidth="8" 
          strokeDasharray={circumference} 
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-[#1F2937]">{percentage}%</span>
      </div>
      <p className="text-[10px] text-[#6B7280] mt-2">{label}</p>
    </div>
  );
}

// Leader Item
function LeaderItem({ leader }: { leader: { name: string; perspective: string; percentage: number } }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-[#1A3A5C] flex items-center justify-center text-white text-xs font-medium">
        {leader.name.charAt(0)}
      </div>
      <div className="flex-1">
        <p className="text-xs font-medium text-[#1F2937]">{leader.name}</p>
        <p className="text-[10px] text-[#22C55E]">{leader.perspective}</p>
      </div>
      <span className="text-xs font-bold text-[#1F2937]">{leader.percentage}%</span>
    </div>
  );
}

// Activity Item
function ActivityItem({ activity }: { activity: { text: string; time: string; color: string } }) {
  const dotColor = activity.color === 'green' ? 'bg-[#22C55E]' : 
                   activity.color === 'orange' ? 'bg-[#F59E0B]' : 'bg-[#3B82F6]';
  return (
    <div className="flex items-start gap-2">
      <div className={`w-2 h-2 rounded-full ${dotColor} mt-1.5 flex-shrink-0`} />
      <div className="flex-1">
        <p className="text-[10px] text-[#1F2937] leading-tight">{activity.text}</p>
        <p className="text-[9px] text-[#9CA3AF] mt-0.5">{activity.time}</p>
      </div>
    </div>
  );
}

// Bar Chart
function BarChart({ data }: { data: { month: string; value: number }[] }) {
  const maxValue = Math.max(...data.map(d => d.value));
  return (
    <div className="flex items-end justify-between h-40 gap-1.5 px-2">
      {data.map((item, idx) => (
        <div key={idx} className="flex flex-col items-center flex-1 relative group">
          <div className="relative w-full flex items-end" style={{ height: '140px' }}>
            <div 
              className="w-full bg-[#3B82F6] rounded-t hover:bg-[#2563EB] transition-colors"
              style={{ height: `${(item.value / maxValue) * 100}%`, minHeight: '8px' }}
            />
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1F2937] text-white text-[9px] px-2 py-0.5 rounded whitespace-nowrap">
              {item.value}%
            </div>
          </div>
          <p className="text-[9px] text-[#6B7280] mt-1.5 font-medium">{item.month}</p>
        </div>
      ))}
    </div>
  );
}

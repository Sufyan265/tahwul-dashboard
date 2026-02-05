import Link from 'next/link';
import { StatusBadge } from './StatusBadge';
import type { DashboardCard as DashboardCardType } from '@/types';

interface DashboardCardProps {
  card: DashboardCardType;
}

export function DashboardCard({ card }: DashboardCardProps) {
  return (
    <Link href={`/details/${card.id}`}>
      <div className="bg-white rounded-[10px] border border-[#E0E8ED] p-4 hover:shadow-md transition-shadow cursor-pointer">
        {/* Card Header */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-[#17181C] font-medium text-sm leading-tight flex-1 pr-2">
            {card.title}
          </h3>
          {/* Status Badges */}
          <div className="flex items-center gap-1.5">
            {card.status.map((status, index) => (
              <StatusBadge 
                key={index} 
                count={status.count} 
                color={status.color} 
                size="sm" 
              />
            ))}
          </div>
        </div>

        {/* Description if available */}
        {card.description && (
          <p className="text-[#8597A8] text-xs leading-relaxed mb-3 line-clamp-2">
            {card.description}
          </p>
        )}

        {/* Progress Bar if available */}
        {card.progress !== undefined && (
          <div className="mt-auto">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[#8597A8] text-[10px]">Progress</span>
              <span className="text-[#17181C] text-[10px] font-medium">{card.progress}%</span>
            </div>
            <div className="h-1.5 bg-[#E0E8ED] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#1EA54E] rounded-full transition-all duration-300"
                style={{ width: `${card.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}

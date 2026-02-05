interface StatusBadgeProps {
  count: number;
  color: 'green' | 'orange' | 'red' | 'blue' | 'gray';
  size?: 'sm' | 'md' | 'lg';
}

const colorMap = {
  green: 'bg-[#1EA54E]',
  orange: 'bg-[#F59F0A]',
  red: 'bg-[#DB1F26]',
  blue: 'bg-[#0078D7]',
  gray: 'bg-[#8597A8]',
};

const sizeMap = {
  sm: 'w-5 h-5 text-[10px]',
  md: 'w-6 h-6 text-xs',
  lg: 'w-7 h-7 text-sm',
};

export function StatusBadge({ count, color, size = 'md' }: StatusBadgeProps) {
  return (
    <div 
      className={`${colorMap[color]} ${sizeMap[size]} rounded-full flex items-center justify-center text-white font-medium`}
    >
      {count}
    </div>
  );
}

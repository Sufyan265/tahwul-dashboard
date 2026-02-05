// Dashboard Types

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  isActive?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  role: string;
}

export interface StatusBadge {
  count: number;
  color: 'green' | 'orange' | 'red' | 'blue' | 'gray';
}

export interface DashboardCard {
  id: string;
  title: string;
  category: string;
  status: StatusBadge[];
  progress?: number;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  items: DashboardCard[];
}

// Details Page Types
export interface Evidence {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'pending';
  attachments?: string[];
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  department: string;
}

export interface DetailItem {
  id: string;
  title: string;
  description: string;
  progress: number;
  status: 'completed' | 'in-progress' | 'pending' | 'overdue';
  leaders: Leader[];
  evidence: Evidence[];
  dueDate?: string;
}

// Tracking Page Types
export interface TrackingItem {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'pending' | 'completed';
  progress: number;
  assignee: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
}

export interface TrackingCategory {
  id: string;
  name: string;
  items: TrackingItem[];
  totalItems: number;
  completedItems: number;
}

// Notification
export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'warning' | 'success' | 'error';
}

// Sidebar Menu
export interface SidebarMenu {
  items: NavigationItem[];
  user: User;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'lead' | 'user';
  department: string;
  joinDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'completed' | 'on-hold';
  teamMembers: ProjectMember[];
  totalHours: number;
  completionPercentage: number;
}

export interface ProjectMember {
  userId: string;
  user: User;
  role: 'admin' | 'lead' | 'member';
  joinDate: string;
  hoursLogged: number;
}

export interface TimesheetEntry {
  id: string;
  userId: string;
  projectId: string;
  date: string;
  hours: number;
  description: string;
  category: 'productive' | 'non-productive' | 'meeting' | 'break';
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  approvedBy?: string;
  approvedAt?: string;
  taskId?: string;
  subTaskId?: string;
  workArea?: string;
  workType?: string;
  extraNote?: string;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  type: 'sick' | 'vacation' | 'personal' | 'emergency';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  loading: boolean;
  error: string | null;
}

export interface TimesheetState {
  entries: TimesheetEntry[];
  loading: boolean;
  error: string | null;
  currentWeek: string;
}

export interface DashboardStats {
  totalHours: number;
  productiveHours: number;
  nonProductiveHours: number;
  pendingApprovals: number;
  teamMembers: number;
  activeProjects: number;
}
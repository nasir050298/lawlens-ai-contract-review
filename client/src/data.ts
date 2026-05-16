import { 
  LayoutDashboard, FileSearch, ShieldAlert, ListChecks, Scale, CalendarClock, 
  BarChart3, Bot, LockKeyhole, ScrollText
} from 'lucide-react';

export const navItems = [
  { label: 'Legal Dashboard', icon: LayoutDashboard },
  { label: 'Contract Analyzer', icon: FileSearch },
  { label: 'Risk Review', icon: ShieldAlert },
  { label: 'Clause Library', icon: ScrollText },
  { label: 'Compliance Check', icon: ListChecks },
  { label: 'Obligation Tracker', icon: CalendarClock },
  { label: 'Case Reports', icon: Scale },
  { label: 'Legal Analytics', icon: BarChart3 },
  { label: 'Security Center', icon: LockKeyhole },
  { label: 'AI Legal Assistant', icon: Bot }
];

export const riskSeries = [
  { month: 'Jan', low: 42, medium: 18, high: 9 },
  { month: 'Feb', low: 45, medium: 20, high: 7 },
  { month: 'Mar', low: 38, medium: 24, high: 10 },
  { month: 'Apr', low: 52, medium: 19, high: 6 },
  { month: 'May', low: 57, medium: 22, high: 8 },
  { month: 'Jun', low: 61, medium: 16, high: 5 }
];

export const clauseStats = [
  { name: 'Confidentiality', value: 96 },
  { name: 'Termination', value: 88 },
  { name: 'Liability', value: 72 },
  { name: 'IP Rights', value: 67 },
  { name: 'Governing Law', value: 91 }
];

export const reports = [
  { title: 'NDA Review — Vendor Alpha', risk: 'Low', score: 22, owner: 'Legal Analyst', status: 'Completed' },
  { title: 'Service Agreement — CloudOps', risk: 'High', score: 78, owner: 'Compliance', status: 'Needs Review' },
  { title: 'Employment Contract — APAC', risk: 'Medium', score: 46, owner: 'HR Legal', status: 'In Review' },
  { title: 'Software License — Orion', risk: 'Critical', score: 91, owner: 'General Counsel', status: 'Escalated' }
];

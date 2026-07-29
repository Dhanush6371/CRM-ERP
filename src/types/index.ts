export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';
export type DealStage = 'Lead' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'Todo' | 'In Progress' | 'Done';
export type ActivityType = 'Call' | 'Email' | 'Meeting' | 'Note' | 'Task';
export type CustomerStatus = 'Active' | 'Inactive' | 'Churned';
export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  status: CustomerStatus;
  avatar: string;
  location: string;
  value: number;
  tags: string[];
  lastContact: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: LeadStatus;
  source: string;
  score: number;
  value: number;
  avatar: string;
  owner: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  website: string;
  employees: number;
  revenue: number;
  logo: string;
  location: string;
  status: 'Active' | 'Inactive';
  contacts: number;
  deals: number;
  description: string;
  founded: number;
}

export interface Deal {
  id: string;
  title: string;
  company: string;
  contact: string;
  value: number;
  stage: DealStage;
  probability: number;
  owner: string;
  expectedClose: string;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  assignee: string;
  relatedTo: string;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  contact: string;
  avatar: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'meeting' | 'task' | 'event' | 'call';
  attendees: string[];
  location: string;
}

export interface User {
  name: string;
  email: string;
  role: string;
  avatar: string;
}

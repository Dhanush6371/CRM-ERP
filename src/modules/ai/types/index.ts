export type AgentStatus = 'Running' | 'Idle' | 'Offline';

export interface AIAgent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  avatar: string;
  color: string;
  category: string;
  tasksCompleted: number;
  avgResponseTime: string;
  model: string;
  lastActive: string;
  capabilities: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  type?: 'text' | 'code' | 'table' | 'chart';
  meta?: {
    agent?: string;
    tokens?: number;
    responseTime?: string;
  };
}

export interface Conversation {
  id: string;
  title: string;
  agentId: string;
  agentName: string;
  agentAvatar: string;
  pinned: boolean;
  lastMessage: string;
  timestamp: string;
  unread: number;
  messages: ChatMessage[];
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  category: string;
  prompt: string;
  icon: string;
  favorite: boolean;
  uses: number;
  author: string;
  tags: string[];
}

export interface AIAnalytics {
  totalAgents: number;
  activeAgents: number;
  runningTasks: number;
  completedTasks: number;
  todayConversations: number;
  aiUsage: number;
  savedPrompts: number;
  automationSuccess: number;
  estimatedTimeSaved: string;
  avgResponseTime: string;
  agentUsage: { agent: string; uses: number }[];
  taskCompletion: { week: string; completed: number; pending: number }[];
  conversationsTrend: { day: string; count: number }[];
  promptUsage: { category: string; count: number; color: string }[];
  agentPerformance: { agent: string; score: number; tasks: number }[];
  recentActivity: {
    id: string;
    agent: string;
    agentAvatar: string;
    action: string;
    target: string;
    timestamp: string;
  }[];
}

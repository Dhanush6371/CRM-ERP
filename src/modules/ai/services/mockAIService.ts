import type { AIAgent, Conversation, PromptTemplate, AIAnalytics, ChatMessage } from '../types';
import {
  mockAgents, mockConversations, mockPrompts, mockAnalytics,
  generateMockResponse,
} from '../mock';

export interface ChatResponse {
  message: ChatMessage;
  conversationId: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockAIService = {
  async listAgents(): Promise<AIAgent[]> {
    await delay(300);
    return mockAgents;
  },

  async getAgent(id: string): Promise<AIAgent | undefined> {
    await delay(200);
    return mockAgents.find((a) => a.id === id);
  },

  async getConversations(): Promise<Conversation[]> {
    await delay(300);
    return mockConversations;
  },

  async getConversation(id: string): Promise<Conversation | undefined> {
    await delay(200);
    return mockConversations.find((c) => c.id === id);
  },

  async chat(query: string, agentId?: string): Promise<ChatResponse> {
    await delay(800 + Math.random() * 600);
    const agent = agentId ? mockAgents.find((a) => a.id === agentId) : null;
    const responseText = generateMockResponse(query);
    const message: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: responseText,
      timestamp: new Date().toISOString(),
      type: responseText.includes('|') ? 'table' : 'text',
      meta: {
        agent: agent?.name ?? 'Nexus AI',
        tokens: Math.floor(50 + Math.random() * 300),
        responseTime: `${(0.5 + Math.random() * 1.5).toFixed(1)}s`,
      },
    };
    return { message, conversationId: `conv-${Date.now()}` };
  },

  async runPrompt(prompt: PromptTemplate): Promise<string> {
    await delay(800 + Math.random() * 600);
    return generateMockResponse(prompt.prompt);
  },

  async getPrompts(): Promise<PromptTemplate[]> {
    await delay(200);
    return mockPrompts;
  },

  async getAnalytics(): Promise<AIAnalytics> {
    await delay(300);
    return mockAnalytics;
  },

  async toggleAgentStatus(agentId: string): Promise<AIAgent | undefined> {
    await delay(200);
    const agent = mockAgents.find((a) => a.id === agentId);
    if (agent) {
      agent.status = agent.status === 'Running' ? 'Idle' : 'Running';
      agent.lastActive = 'just now';
    }
    return agent;
  },

  async duplicateAgent(agentId: string): Promise<AIAgent | undefined> {
    await delay(300);
    const agent = mockAgents.find((a) => a.id === agentId);
    if (!agent) return undefined;
    const copy: AIAgent = {
      ...agent,
      id: `agent-${Date.now()}`,
      name: `${agent.name} (Copy)`,
      tasksCompleted: 0,
      status: 'Idle',
    };
    mockAgents.push(copy);
    return copy;
  },
};

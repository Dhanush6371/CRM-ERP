import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Pin, Plus, Send, Bot, User as UserIcon, Sparkles,
  Code2, Table, FileText, Copy, Check, MessageSquare, X,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useAI } from '@/modules/ai/hooks/useAI';
import { mockConversations } from '@/modules/ai/mock';
import { mockAIService } from '@/modules/ai/services/mockAIService';
import type { Conversation, ChatMessage } from '@/modules/ai/types';

const suggestedPrompts = [
  'Generate sales report',
  'Find low stock products',
  'Summarize customer Acme Corp',
  'Show overdue invoices',
  'Create job description',
];

function renderMarkdown(content: string): React.ReactNode {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let tableRows: string[][] | null = null;
  let tableKey = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('|') && line.endsWith('|')) {
      if (!tableRows) tableRows = [];
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (!cells.every((c) => /^[-:]+$/.test(c))) {
        tableRows.push(cells);
      }
      continue;
    }

    if (tableRows) {
      elements.push(
        <div key={`table-${tableKey++}`} className="my-3 overflow-x-auto scrollbar-thin">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                {tableRows[0]?.map((cell, ci) => (
                  <th key={ci} className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.slice(1).map((row, ri) => (
                <tr key={ri} className="border-b last:border-0">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 text-sm">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = null;
    }

    if (line.startsWith('## ')) {
      elements.push(<h3 key={i} className="mt-4 mb-2 font-display text-base font-bold">{line.slice(3)}</h3>);
    } else if (line.startsWith('# ')) {
      elements.push(<h2 key={i} className="mt-4 mb-2 font-display text-lg font-bold">{line.slice(2)}</h2>);
    } else if (line.startsWith('### ')) {
      elements.push(<h4 key={i} className="mt-3 mb-1.5 font-semibold text-sm">{line.slice(4)}</h4>);
    } else if (line.startsWith('- ') || line.startsWith('1. ')) {
      elements.push(
        <div key={i} className="flex gap-2 my-0.5 text-sm">
          <span className="text-primary">{line.startsWith('- ') ? '•' : line.slice(0, 2)}</span>
          <span>{renderInline(line.startsWith('- ') ? line.slice(2) : line.slice(3))}</span>
        </div>
      );
    } else if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <div key={`code-${i}`} className="my-3 overflow-x-auto scrollbar-thin rounded-lg border bg-muted/50 p-3">
          <pre className="text-xs font-mono"><code>{codeLines.join('\n')}</code></pre>
        </div>
      );
    } else if (line.trim() === '') {
      elements.push(<div key={i} className="h-2" />);
    } else {
      elements.push(<p key={i} className="text-sm leading-relaxed">{renderInline(line)}</p>);
    }
  }

  if (tableRows) {
    elements.push(
      <div key={`table-${tableKey++}`} className="my-3 overflow-x-auto scrollbar-thin">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b bg-muted/30">
              {tableRows[0]?.map((cell, ci) => (
                <th key={ci} className="px-3 py-2 text-left text-xs font-semibold text-muted-foreground">{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableRows.slice(1).map((row, ri) => (
              <tr key={ri} className="border-b last:border-0">
                {row.map((cell, ci) => (
                  <td key={ci} className="px-3 py-2 text-sm">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return elements;
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function MessageContent({ message }: { message: ChatMessage }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="group relative">
      <div className="prose prose-sm max-w-none">
        {renderMarkdown(message.content)}
      </div>
      {message.role === 'assistant' && (
        <button
          onClick={() => { navigator.clipboard.writeText(message.content); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
          className="absolute -top-2 right-0 flex h-7 w-7 items-center justify-center rounded-lg border bg-background opacity-0 transition-opacity group-hover:opacity-100"
          title="Copy"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      )}
      {message.meta && (
        <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
          <span>{message.meta.agent}</span>
          <span>·</span>
          <span>{message.meta.tokens} tokens</span>
          <span>·</span>
          <span>{message.meta.responseTime}</span>
        </div>
      )}
    </div>
  );
}

export function ConversationsPage() {
  const [conversations, setConversations] = useState(mockConversations);
  const [activeConv, setActiveConv] = useState<Conversation | null>(mockConversations[0] ?? null);
  const [search, setSearch] = useState('');
  const [input, setInput] = useState('');
  const { messages, loading, streamingText, send, scrollRef } = useAI();

  useEffect(() => {
    if (activeConv) {
      // Load conversation messages into the chat
      send('', activeConv.agentId).catch(() => {});
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pinned = conversations.filter((c) => c.pinned);
  const recent = conversations.filter((c) => !c.pinned);
  const filteredPinned = pinned.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));
  const filteredRecent = recent.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));

  const handleSend = () => {
    if (!input.trim()) return;
    send(input, activeConv?.agentId);
    setInput('');
  };

  const newConversation = () => {
    setActiveConv(null);
    send('');
  };

  return (
    <div>
      <PageHeader title="Conversations" description="Chat with your AI agents" >
        <Button size="sm" onClick={newConversation}>
          <Plus className="mr-2 h-4 w-4" />
          New Chat
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[300px_1fr]">
        {/* Left Panel: Conversation History */}
        <Card className="card-premium overflow-hidden lg:max-h-[calc(100vh-180px)]">
          <div className="border-b p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search conversations..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
            </div>
          </div>
          <div className="overflow-y-auto scrollbar-thin p-2">
            {filteredPinned.length > 0 && (
              <div className="mb-2">
                <p className="flex items-center gap-1.5 px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <Pin className="h-3 w-3" /> Pinned
                </p>
                {filteredPinned.map((conv) => (
                  <button key={conv.id} onClick={() => setActiveConv(conv)} className={cn('flex w-full items-start gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors', activeConv?.id === conv.id ? 'bg-primary/10' : 'hover:bg-accent/50')}>
                    <img src={conv.agentAvatar} alt={conv.agentName} className="h-8 w-8 rounded-lg shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{conv.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
                    </div>
                    {conv.unread > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{conv.unread}</span>}
                  </button>
                ))}
              </div>
            )}
            <div>
              <p className="px-2 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Recent</p>
              {filteredRecent.map((conv) => (
                <button key={conv.id} onClick={() => setActiveConv(conv)} className={cn('flex w-full items-start gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors', activeConv?.id === conv.id ? 'bg-primary/10' : 'hover:bg-accent/50')}>
                  <img src={conv.agentAvatar} alt={conv.agentName} className="h-8 w-8 rounded-lg shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{conv.title}</p>
                    <p className="truncate text-xs text-muted-foreground">{conv.lastMessage}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Right Panel: Chat Window */}
        <Card className="card-premium flex flex-col overflow-hidden lg:max-h-[calc(100vh-180px)]">
          {/* Chat Header */}
          <div className="flex items-center gap-3 border-b p-4">
            {activeConv ? (
              <>
                <img src={activeConv.agentAvatar} alt={activeConv.agentName} className="h-10 w-10 rounded-lg" />
                <div>
                  <p className="text-sm font-bold">{activeConv.agentName}</p>
                  <p className="text-xs text-muted-foreground">{activeConv.title}</p>
                </div>
                <Badge variant="outline" className="ml-auto text-xs gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  Online
                </Badge>
              </>
            ) : (
              <>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Nexus AI</p>
                  <p className="text-xs text-muted-foreground">New conversation</p>
                </div>
              </>
            )}
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin p-4">
            {messages.length === 0 && !loading && !streamingText && (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <p className="mt-4 text-sm font-medium">Start a conversation</p>
                <p className="mt-1 text-xs text-muted-foreground">Choose a prompt below or type your own question</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {suggestedPrompts.map((p) => (
                    <button key={p} onClick={() => send(p, activeConv?.agentId)} className="rounded-full border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:bg-accent/40">
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={cn('mb-4 flex gap-3', msg.role === 'user' && 'flex-row-reverse')}>
                <div className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', msg.role === 'assistant' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                  {msg.role === 'assistant' ? <Bot className="h-4 w-4" /> : <UserIcon className="h-4 w-4 text-muted-foreground" />}
                </div>
                <div className={cn('max-w-[80%] rounded-xl px-4 py-3', msg.role === 'assistant' ? 'bg-muted/50' : 'bg-primary text-primary-foreground')}>
                  <MessageContent message={msg} />
                </div>
              </div>
            ))}

            {/* Streaming response */}
            {loading && (
              <div className="mb-4 flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="max-w-[80%] rounded-xl bg-muted/50 px-4 py-3">
                  {streamingText ? (
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">{streamingText}<span className="inline-block w-1 h-4 ml-0.5 bg-primary animate-pulse" /></div>
                  ) : (
                    <div className="flex items-center gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }} className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 rounded-lg border bg-muted/50 px-3 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:bg-background"
              />
              <Button size="icon" onClick={handleSend} disabled={loading || !input.trim()} className="h-10 w-10">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

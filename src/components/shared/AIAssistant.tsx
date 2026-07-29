import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Bot, User as UserIcon, Clock, MessageSquare, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mockAgents } from '@/modules/ai/mock';
import { generateMockResponse } from '@/modules/ai/mock';

interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
}

const suggestedPrompts = [
  'Show overdue invoices',
  'Find customer Acme Corp',
  'Generate sales summary',
  'List low stock products',
  'Summarize revenue',
  'Create job description',
];

const recentAgents = mockAgents.filter(a => a.status === 'Running').slice(0, 4);

export function AIAssistant({ initialPrompt }: { initialPrompt?: string }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'init', role: 'ai', text: 'Hi! I am Nexus AI, your ERP assistant. How can I help you today?' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, streamingText]);

  // Handle pre-filled prompt from ERP module "Ask AI" buttons
  useEffect(() => {
    if (initialPrompt) {
      setOpen(true);
      setInput(initialPrompt);
    }
  }, [initialPrompt]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now() + '-u', role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const fullResponse = generateMockResponse(text);
    setTimeout(() => {
      setTyping(false);
      const words = fullResponse.split(' ');
      let current = '';
      words.forEach((word, i) => {
        setTimeout(() => {
          current += (i > 0 ? ' ' : '') + word;
          setStreamingText(current);
          if (i === words.length - 1) {
            setTimeout(() => {
              const aiMsg: Message = { id: Date.now() + '-a', role: 'ai', text: fullResponse };
              setMessages((prev) => [...prev, aiMsg]);
              setStreamingText('');
            }, 100);
          }
        }, i * 30);
      });
    }, 600);
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring' }}
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-110"
        aria-label="Open AI Assistant"
      >
        <Sparkles className="h-5 w-5" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-[90] flex h-[560px] w-[400px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl border bg-popover shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold">Nexus AI</p>
                  <p className="text-[10px] text-muted-foreground">ERP Assistant</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent">
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 scrollbar-thin">
              {messages.map((msg) => (
                <div key={msg.id} className={cn('flex gap-2.5', msg.role === 'user' && 'flex-row-reverse')}>
                  <div className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                    msg.role === 'ai' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  )}>
                    {msg.role === 'ai' ? <Bot className="h-4 w-4" /> : <UserIcon className="h-4 w-4 text-muted-foreground" />}
                  </div>
                  <div className={cn(
                    'max-w-[75%] rounded-xl px-3 py-2 text-sm whitespace-pre-wrap',
                    msg.role === 'ai' ? 'bg-muted/60' : 'bg-primary text-primary-foreground'
                  )}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing / Streaming */}
              {typing && (
                <div className="flex gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex items-center gap-1 rounded-xl bg-muted/60 px-3 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                        className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
                      />
                    ))}
                  </div>
                </div>
              )}
              {streamingText && !typing && (
                <div className="flex gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="max-w-[75%] rounded-xl bg-muted/60 px-3 py-2 text-sm whitespace-pre-wrap">
                    {streamingText}<span className="inline-block w-1 h-4 ml-0.5 bg-primary animate-pulse" />
                  </div>
                </div>
              )}
            </div>

            {/* Recent Agents */}
            {messages.length <= 1 && !typing && (
              <div className="border-t px-4 py-2">
                <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  <Zap className="h-3 w-3" /> Recent Agents
                </p>
                <div className="flex gap-2">
                  {recentAgents.map((agent) => (
                    <div key={agent.id} className="flex items-center gap-1.5 rounded-lg border px-2 py-1">
                      <img src={agent.avatar} alt={agent.name} className="h-5 w-5 rounded" />
                      <span className="text-xs">{agent.name.split(' ')[0]}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suggested prompts */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 px-4 pb-2">
                {suggestedPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => send(p)}
                    className="rounded-full border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:bg-accent/40"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="flex items-center gap-2 border-t p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send(input)}
                placeholder="Ask anything..."
                className="flex-1 rounded-lg border bg-muted/50 px-3 py-2 text-sm outline-none transition-colors focus:border-primary focus:bg-background"
              />
              <button
                onClick={() => send(input)}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

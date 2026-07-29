import { useState, useCallback, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { mockAIService } from '../services/mockAIService';

export function useAI() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, streamingText, loading]);

  const send = useCallback(async (text: string, agentId?: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setStreamingText('');

    const response = await mockAIService.chat(text, agentId);

    const fullText = response.message.content;
    const words = fullText.split(' ');
    let current = '';
    for (let i = 0; i < words.length; i++) {
      current += (i > 0 ? ' ' : '') + words[i];
      setStreamingText(current);
      await new Promise((r) => setTimeout(r, 20 + Math.random() * 30));
    }

    setMessages((prev) => [...prev, response.message]);
    setStreamingText('');
    setLoading(false);
  }, [loading]);

  const reset = useCallback(() => {
    setMessages([]);
    setStreamingText('');
  }, []);

  return { messages, loading, streamingText, send, reset, scrollRef };
}

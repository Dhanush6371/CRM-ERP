import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AskAIButtonProps {
  prompt: string;
  className?: string;
  label?: string;
  onClick?: (prompt: string) => void;
}

export function AskAIButton({ prompt, className, label = 'Ask AI', onClick }: AskAIButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick?.(prompt)}
      className={cn(
        'flex items-center gap-1.5 rounded-lg border bg-gradient-to-r from-primary/10 to-primary/5 px-2.5 py-1.5 text-xs font-medium text-primary transition-all hover:border-primary/30 hover:from-primary/15 hover:to-primary/10',
        className,
      )}
    >
      <Sparkles className="h-3.5 w-3.5" />
      {label}
    </motion.button>
  );
}

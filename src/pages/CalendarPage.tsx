import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Video, Phone, CheckSquare, Calendar as CalendarIcon } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { calendarEvents } from '@/data/mock';
import type { CalendarEvent } from '@/types';
import { cn } from '@/lib/utils';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const eventStyles: Record<string, { dot: string; bg: string; icon: typeof Video }> = {
  meeting: { dot: 'bg-primary', bg: 'bg-primary/10', icon: Video },
  call: { dot: 'bg-warning', bg: 'bg-warning/10', icon: Phone },
  task: { dot: 'bg-success', bg: 'bg-success/10', icon: CheckSquare },
  event: { dot: 'bg-chart-4', bg: 'bg-chart-4/10', icon: CalendarIcon },
};

export function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toDateString();

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) cells.push(null);

  const eventsForDate = (day: number | null): CalendarEvent[] => {
    if (!day) return [];
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return calendarEvents.filter((e) => e.date === dateStr);
  };

  const selectedEvents = selectedDate ? eventsForDate(parseInt(selectedDate.split('-')[2])) : [];
  const upcomingEvents = [...calendarEvents].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  return (
    <div>
      <PageHeader title="Calendar" description="Manage your meetings, tasks, and events">
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          New Event
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Calendar */}
        <Card className="card-premium lg:col-span-2">
          <CardContent className="p-5">
            {/* Month nav */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">{MONTHS[month]} {year}</h2>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={prevMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setCurrentDate(new Date())}>
                  Today
                </Button>
                <Button variant="ghost" size="icon" onClick={nextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1">
              {DAYS.map((d) => (
                <div key={d} className="pb-2 text-center text-xs font-semibold uppercase text-muted-foreground">
                  {d}
                </div>
              ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, i) => {
                const dayEvents = eventsForDate(day);
                const dateStr = day ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : '';
                const isToday = day && new Date(year, month, day).toDateString() === today;
                const isSelected = selectedDate === dateStr;

                return (
                  <button
                    key={i}
                    disabled={!day}
                    onClick={() => day && setSelectedDate(dateStr)}
                    className={cn(
                      'flex min-h-[72px] flex-col rounded-lg border p-1.5 text-left transition-all',
                      !day && 'cursor-default border-transparent',
                      day && 'hover:border-primary/30 hover:bg-accent/40',
                      isSelected && 'border-primary bg-primary/5',
                      isToday && !isSelected && 'border-primary/50 bg-primary/5',
                    )}
                  >
                    {day && (
                      <>
                        <span className={cn(
                          'mb-1 flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium',
                          isToday && 'bg-primary text-primary-foreground'
                        )}>
                          {day}
                        </span>
                        <div className="space-y-0.5">
                          {dayEvents.slice(0, 2).map((evt) => {
                            const style = eventStyles[evt.type];
                            return (
                              <div
                                key={evt.id}
                                className={cn('truncate rounded px-1 py-0.5 text-[10px] font-medium', style.bg)}
                              >
                                {evt.title}
                              </div>
                            );
                          })}
                          {dayEvents.length > 2 && (
                            <span className="px-1 text-[10px] text-muted-foreground">+{dayEvents.length - 2} more</span>
                          )}
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Sidebar: selected day + upcoming */}
        <div className="space-y-4">
          {/* Selected day events */}
          <Card className="card-premium">
            <CardContent className="p-5">
              <h3 className="mb-3 font-semibold">
                {selectedDate
                  ? new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
                  : 'Select a date'}
              </h3>
              <AnimatePresence mode="wait">
                {selectedEvents.length > 0 ? (
                  <motion.div
                    key={selectedDate}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-2"
                  >
                    {selectedEvents.map((evt) => {
                      const style = eventStyles[evt.type];
                      const Icon = style.icon;
                      return (
                        <div key={evt.id} className="flex items-center gap-3 rounded-xl border p-3">
                          <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg', style.bg)}>
                            <Icon className={cn('h-4 w-4', style.dot.replace('bg-', 'text-'))} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{evt.title}</p>
                            <p className="text-xs text-muted-foreground">{evt.time} · {evt.location}</p>
                          </div>
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <CalendarIcon className="h-8 w-8 text-muted-foreground/40" />
                    <p className="mt-2 text-sm text-muted-foreground">No events for this day</p>
                  </div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>

          {/* Upcoming events */}
          <Card className="card-premium">
            <CardContent className="p-5">
              <h3 className="mb-3 font-semibold">Upcoming Events</h3>
              <div className="space-y-2">
                {upcomingEvents.map((evt) => {
                  const style = eventStyles[evt.type];
                  const Icon = style.icon;
                  return (
                    <div key={evt.id} className="flex items-center gap-3 rounded-lg p-2 hover:bg-accent/50">
                      <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', style.bg)}>
                        <Icon className={cn('h-4 w-4', style.dot.replace('bg-', 'text-'))} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{evt.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {evt.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

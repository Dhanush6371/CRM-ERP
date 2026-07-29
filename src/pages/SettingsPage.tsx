import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings as SettingsIcon, Palette, Bell, Users, Shield, Plus,
  Check, X, Mail, Phone, MapPin, Sun, Moon, Monitor,
  Building2, Coins, Receipt, Plug, Lock, ScrollText, Globe,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

const tabs = [
  { id: 'general', label: 'General', icon: SettingsIcon },
  { id: 'organization', label: 'Organization', icon: Building2 },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'roles', label: 'Roles', icon: Shield },
  { id: 'currencies', label: 'Currencies', icon: Coins },
  { id: 'taxes', label: 'Taxes', icon: Receipt },
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'audit', label: 'Audit Logs', icon: ScrollText },
];

const teamMembers = [
  { name: 'Alex Morgan', email: 'alex@nexus.com', role: 'Admin', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=AM&backgroundColor=2563eb&textColor=ffffff' },
  { name: 'Sam Carter', email: 'sam@nexus.com', role: 'Manager', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SC&backgroundColor=059669&textColor=ffffff' },
  { name: 'Jordan Lee', email: 'jordan@nexus.com', role: 'Sales', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=JL&backgroundColor=d97706&textColor=ffffff' },
  { name: 'Taylor Reed', email: 'taylor@nexus.com', role: 'Sales', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=TR&backgroundColor=dc2626&textColor=ffffff' },
  { name: 'Casey Brooks', email: 'casey@nexus.com', role: 'Support', avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=CB&backgroundColor=7c3aed&textColor=ffffff' },
];

const rolePermissions = [
  { role: 'Administrator', permissions: ['Full access', 'Manage users', 'View reports', 'Edit settings'], color: 'bg-destructive/10 text-destructive' },
  { role: 'Manager', permissions: ['View all data', 'Manage team', 'View reports', 'Limited settings'], color: 'bg-warning/10 text-warning' },
  { role: 'Sales Rep', permissions: ['Own data', 'Create deals', 'Edit contacts', 'No settings'], color: 'bg-primary/10 text-primary' },
  { role: 'Support', permissions: ['View customers', 'Edit notes', 'No reports', 'No settings'], color: 'bg-success/10 text-success' },
];

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <PageHeader title="Settings" description="Configure your workspace and preferences" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Tabs sidebar */}
        <nav className="space-y-1 lg:col-span-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  activeTab === tab.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <Icon className="h-[18px] w-[18px]" />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Tab content */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {/* General */}
              {activeTab === 'general' && (
                <div className="space-y-4">
                  <Card className="card-premium">
                    <CardHeader>
                      <CardTitle>Workspace Information</CardTitle>
                      <CardDescription>Basic settings for your ERP workspace</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Workspace Name</Label>
                        <Input defaultValue="Nexus CRM" />
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label>Workspace URL</Label>
                          <Input defaultValue="nexus-crm.app" disabled />
                        </div>
                        <div className="space-y-2">
                          <Label>Time Zone</Label>
                          <Input defaultValue="America/Los_Angeles" />
                        </div>
                      </div>
                      <Button onClick={() => toast({ title: 'Settings saved', description: 'Your workspace settings have been updated.' })}>
                        Save Changes
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Appearance */}
              {activeTab === 'appearance' && (
                <Card className="card-premium">
                  <CardHeader>
                    <CardTitle>Theme & Appearance</CardTitle>
                    <CardDescription>Customize how Nexus ERP looks</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label className="mb-3 block">Theme</Label>
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { id: 'light', label: 'Light', icon: Sun },
                          { id: 'dark', label: 'Dark', icon: Moon },
                          { id: 'system', label: 'System', icon: Monitor },
                        ].map((opt) => {
                          const Icon = opt.icon;
                          const isActive = theme === opt.id || (opt.id === 'system' && false);
                          return (
                            <button
                              key={opt.id}
                              onClick={() => opt.id !== 'system' && setTheme(opt.id as 'light' | 'dark')}
                              className={cn(
                                'flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all',
                                isActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'
                              )}
                            >
                              <Icon className={cn('h-5 w-5', isActive ? 'text-primary' : 'text-muted-foreground')} />
                              <span className="text-sm font-medium">{opt.label}</span>
                              {isActive && <Check className="h-4 w-4 text-primary" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Compact mode</p>
                          <p className="text-xs text-muted-foreground">Reduce spacing and padding</p>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Show animations</p>
                          <p className="text-xs text-muted-foreground">Enable smooth transitions</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Sidebar collapsed</p>
                          <p className="text-xs text-muted-foreground">Start with sidebar collapsed</p>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <Card className="card-premium">
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Choose what you want to be notified about</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    {[
                      { label: 'New leads', desc: 'When a new lead is assigned to you', checked: true },
                      { label: 'Deal updates', desc: 'When a deal changes stage or value', checked: true },
                      { label: 'Task reminders', desc: 'Before a task is due', checked: true },
                      { label: 'Mentions', desc: 'When someone mentions you in a note', checked: true },
                      { label: 'Weekly summary', desc: 'Digest of your week every Monday', checked: false },
                      { label: 'Product updates', desc: 'News about Nexus ERP features', checked: false },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between rounded-lg p-3 hover:bg-accent/40">
                        <div>
                          <p className="text-sm font-medium">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                        <Switch defaultChecked={item.checked} />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Team */}
              {activeTab === 'team' && (
                <Card className="card-premium">
                  <CardHeader className="flex-row items-center justify-between">
                    <div>
                      <CardTitle>Team Members</CardTitle>
                      <CardDescription>{teamMembers.length} members in your workspace</CardDescription>
                    </div>
                    <Button size="sm">
                      <Plus className="mr-2 h-4 w-4" />
                      Invite
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {teamMembers.map((member) => (
                      <div key={member.email} className="flex items-center gap-3 rounded-xl border p-3 hover:bg-accent/30">
                        <Avatar>
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{member.email}</p>
                        </div>
                        <Badge variant="outline" className={cn(
                          'text-xs',
                          member.role === 'Admin' ? 'border-destructive/30 text-destructive' : '',
                          member.role === 'Manager' ? 'border-warning/30 text-warning' : '',
                        )}>
                          {member.role}
                        </Badge>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                          <SettingsIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Roles & Permissions */}
              {activeTab === 'roles' && (
                <div className="space-y-4">
                  {rolePermissions.map((rp) => (
                    <Card key={rp.role} className="card-premium">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            {rp.role}
                          </CardTitle>
                          <Badge variant="outline" className={cn('text-xs', rp.color)}>
                            {rp.permissions.length} permissions
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {rp.permissions.map((perm) => (
                            <div key={perm} className="flex items-center gap-1.5 rounded-lg bg-muted/60 px-3 py-1.5 text-xs font-medium">
                              <Check className="h-3 w-3 text-success" />
                              {perm}
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Organization */}
          {activeTab === 'organization' && (
            <Card className="card-premium">
              <CardHeader>
                <CardTitle>Organization Details</CardTitle>
                <CardDescription>Company-wide configuration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Company Name</Label><Input defaultValue="Nexus Industries Inc." /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Industry</Label><Input defaultValue="Technology" /></div>
                  <div className="space-y-2"><Label>Company Size</Label><Input defaultValue="250-500" /></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Default Currency</Label><Input defaultValue="USD" /></div>
                  <div className="space-y-2"><Label>Fiscal Year Start</Label><Input defaultValue="January" /></div>
                </div>
                <Button onClick={() => toast({ title: 'Organization saved' })}>Save</Button>
              </CardContent>
            </Card>
          )}

          {/* Currencies */}
          {activeTab === 'currencies' && (
            <Card className="card-premium">
              <CardHeader className="flex-row items-center justify-between">
                <div><CardTitle>Currencies</CardTitle><CardDescription>Manage exchange rates</CardDescription></div>
                <Button size="sm"><Plus className="mr-2 h-4 w-4" />Add</Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {[{ code: 'USD', name: 'US Dollar', rate: 1.0, symbol: 'D' }, { code: 'EUR', name: 'Euro', rate: 0.92, symbol: 'E' }, { code: 'GBP', name: 'British Pound', rate: 0.79, symbol: 'P' }, { code: 'JPY', name: 'Japanese Yen', rate: 149.5, symbol: 'Y' }].map((c) => (
                  <div key={c.code} className="flex items-center justify-between rounded-xl border p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-lg font-bold text-primary">{c.symbol}</div>
                      <div><p className="text-sm font-medium">{c.code}</p><p className="text-xs text-muted-foreground">{c.name}</p></div>
                    </div>
                    <span className="text-sm font-medium">Rate: {c.rate}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Taxes */}
          {activeTab === 'taxes' && (
            <Card className="card-premium">
              <CardHeader className="flex-row items-center justify-between">
                <div><CardTitle>Tax Configuration</CardTitle><CardDescription>Tax rates and zones</CardDescription></div>
                <Button size="sm"><Plus className="mr-2 h-4 w-4" />Add Tax</Button>
              </CardHeader>
              <CardContent className="space-y-2">
                {[{ name: 'VAT Standard', rate: '20%', scope: 'Sales & Purchases' }, { name: 'VAT Reduced', rate: '5%', scope: 'Sales' }, { name: 'Sales Tax', rate: '8.25%', scope: 'Sales' }, { name: 'Import Duty', rate: '12%', scope: 'Purchases' }].map((t) => (
                  <div key={t.name} className="flex items-center justify-between rounded-xl border p-3">
                    <div><p className="text-sm font-medium">{t.name}</p><p className="text-xs text-muted-foreground">{t.scope}</p></div>
                    <Badge variant="outline" className="text-xs">{t.rate}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Integrations */}
          {activeTab === 'integrations' && (
            <Card className="card-premium">
              <CardHeader><CardTitle>Integrations</CardTitle><CardDescription>Connect external services</CardDescription></CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[{ name: 'Stripe', desc: 'Payment processing', status: 'Connected', color: 'bg-violet-500/10 text-violet-600' }, { name: 'Slack', desc: 'Team notifications', status: 'Connected', color: 'bg-chart-4/10 text-chart-4' }, { name: 'Mailchimp', desc: 'Email marketing', status: 'Available', color: 'bg-warning/10 text-warning' }, { name: 'QuickBooks', desc: 'Accounting sync', status: 'Available', color: 'bg-success/10 text-success' }].map((int) => (
                    <div key={int.name} className="flex items-center justify-between rounded-xl border p-4">
                      <div className="flex items-center gap-3">
                        <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', int.color)}><Plug className="h-5 w-5" /></div>
                        <div><p className="text-sm font-medium">{int.name}</p><p className="text-xs text-muted-foreground">{int.desc}</p></div>
                      </div>
                      <Button variant={int.status === 'Connected' ? 'outline' : 'default'} size="sm">{int.status === 'Connected' ? 'Configure' : 'Connect'}</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Security */}
          {activeTab === 'security' && (
            <div className="space-y-4">
              <Card className="card-premium">
                <CardHeader><CardTitle>Security Settings</CardTitle><CardDescription>Protect your account</CardDescription></CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Two-Factor Authentication</p><p className="text-xs text-muted-foreground">Require 2FA for all admin users</p></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Session Timeout</p><p className="text-xs text-muted-foreground">Auto-logout after 30 minutes</p></div><Switch defaultChecked /></div>
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">IP Whitelist</p><p className="text-xs text-muted-foreground">Restrict access to specific IPs</p></div><Switch /></div>
                  <div className="flex items-center justify-between"><div><p className="text-sm font-medium">Audit Logging</p><p className="text-xs text-muted-foreground">Track all user actions</p></div><Switch defaultChecked /></div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Audit Logs */}
          {activeTab === 'audit' && (
            <Card className="card-premium">
              <CardHeader><CardTitle>Recent Audit Activity</CardTitle><CardDescription>System action log</CardDescription></CardHeader>
              <CardContent className="space-y-2">
                {[{ user: 'Alex Morgan', action: 'Changed workspace settings', time: '2h ago' }, { user: 'Sam Carter', action: 'Updated user role', time: '5h ago' }, { user: 'Jordan Lee', action: 'Exported sales data', time: '1d ago' }, { user: 'Taylor Reed', action: 'Deleted 3 records', time: '2d ago' }, { user: 'Casey Brooks', action: 'Changed password', time: '3d ago' }].map((log, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border p-3">
                    <div><p className="text-sm font-medium">{log.user}</p><p className="text-xs text-muted-foreground">{log.action}</p></div>
                    <span className="text-xs text-muted-foreground">{log.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

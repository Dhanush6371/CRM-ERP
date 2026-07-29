import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User as UserIcon, Mail, Shield, Calendar, LogOut, Moon, Sun, Bell, Globe, Palette } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { currentUser } from '@/data/mock';
import { toast } from '@/hooks/use-toast';

export function ProfilePage() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div>
      <PageHeader title="Profile" description="Manage your personal information and preferences" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="card-premium">
            <CardContent className="flex flex-col items-center p-6 text-center">
              <img src={currentUser.avatar} alt={currentUser.name} className="h-24 w-24 rounded-3xl" />
              <h2 className="mt-4 font-display text-xl font-bold">{currentUser.name}</h2>
              <p className="text-sm text-muted-foreground">{currentUser.email}</p>
              <Badge variant="secondary" className="mt-2 gap-1">
                <Shield className="h-3 w-3" />
                {currentUser.role}
              </Badge>

              <Separator className="my-4" />

              <div className="w-full space-y-2 text-left text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Joined Jan 2024
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="h-4 w-4" />
                  San Francisco, CA
                </div>
              </div>

              <Button variant="destructive" className="mt-6 w-full" onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right column: info + preferences */}
        <div className="space-y-4 lg:col-span-2">
          {/* Personal info */}
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserIcon className="h-5 w-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue={currentUser.name} />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input defaultValue={currentUser.email} />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input defaultValue="+1 (555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input defaultValue={currentUser.role} disabled />
                </div>
              </div>
              <Button onClick={() => toast({ title: 'Profile updated', description: 'Your changes have been saved.' })}>
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="card-premium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {/* Theme */}
              <div className="flex items-center justify-between rounded-lg p-3 hover:bg-accent/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                    {theme === 'light' ? <Sun className="h-4 w-4 text-primary" /> : <Moon className="h-4 w-4 text-primary" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium">Dark Mode</p>
                    <p className="text-xs text-muted-foreground">Toggle between light and dark theme</p>
                  </div>
                </div>
                <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
              </div>

              {/* Email notifications */}
              <div className="flex items-center justify-between rounded-lg p-3 hover:bg-accent/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10">
                    <Mail className="h-4 w-4 text-success" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email Notifications</p>
                    <p className="text-xs text-muted-foreground">Receive updates via email</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              {/* Push notifications */}
              <div className="flex items-center justify-between rounded-lg p-3 hover:bg-accent/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10">
                    <Bell className="h-4 w-4 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Push Notifications</p>
                    <p className="text-xs text-muted-foreground">Browser push alerts</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>

              {/* Weekly digest */}
              <div className="flex items-center justify-between rounded-lg p-3 hover:bg-accent/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-chart-4/10">
                    <Globe className="h-4 w-4 text-chart-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Weekly Digest</p>
                    <p className="text-xs text-muted-foreground">Summary of your week every Monday</p>
                  </div>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

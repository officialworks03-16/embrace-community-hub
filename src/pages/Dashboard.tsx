import DashboardLayout from "@/components/DashboardLayout";
import { useAppStore } from "@/store/useAppStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Users, Shield, GraduationCap } from "lucide-react";

const Dashboard = () => {
  const currentUser = useAppStore((s) => s.currentUser);
  const users = useAppStore((s) => s.users);
  const events = useAppStore((s) => s.events);

  if (!currentUser) return null;

  const stats = [
    { label: "Total Events", value: events.length, icon: Calendar, color: "text-accent" },
    { label: "Total Users", value: users.length, icon: Users, color: "text-accent" },
    { label: "Admins", value: users.filter((u) => u.role === "Admin").length, icon: Shield, color: "text-accent" },
    { label: "Students", value: users.filter((u) => u.role === "Student").length, icon: GraduationCap, color: "text-accent" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground">
            Welcome, <span className="text-accent">{currentUser.username}</span>
          </h1>
          <p className="mt-1 text-muted-foreground">
            {currentUser.role === "Admin" && "You have full admin access to manage users and events."}
            {currentUser.role === "Organizer" && "You can manage and organize events."}
            {currentUser.role === "Student" && "Browse events and manage your profile."}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="glass-card hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold font-display text-foreground">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display">Recent Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {events.slice(0, 5).map((event) => (
                <div key={event.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <div>
                    <p className="font-medium text-foreground">{event.name}</p>
                    <p className="text-sm text-muted-foreground">{event.venue} · {event.date}</p>
                  </div>
                  <span className="text-sm font-medium text-accent">{event.capacity} seats</span>
                </div>
              ))}
              {events.length === 0 && <p className="text-muted-foreground text-sm">No events yet.</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;

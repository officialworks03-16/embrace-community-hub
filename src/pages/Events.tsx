import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAppStore } from "@/store/useAppStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, MapPin, CalendarDays, Users, Ticket, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const Events = () => {
  const currentUser = useAppStore((s) => s.currentUser);
  const events = useAppStore((s) => s.events);
  const createEvent = useAppStore((s) => s.createEvent);
  const updateEvent = useAppStore((s) => s.updateEvent);
  const deleteEvent = useAppStore((s) => s.deleteEvent);
  const registerForEvent = useAppStore((s) => s.registerForEvent);
  const registrations = useAppStore((s) => s.registrations);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", date: "", venue: "", capacity: "" });

  const canEdit = currentUser?.role === "Admin" || currentUser?.role === "Organizer";

  const resetForm = () => {
    setForm({ name: "", date: "", venue: "", capacity: "" });
    setEditId(null);
  };

  const openCreate = () => {
    resetForm();
    setOpen(true);
  };

  const openEdit = (event: typeof events[0]) => {
    setForm({ name: event.name, date: event.date, venue: event.venue, capacity: String(event.capacity) });
    setEditId(event.id);
    setOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cap = parseInt(form.capacity);
    if (isNaN(cap) || cap <= 0) {
      toast.error("Capacity must be a positive number");
      return;
    }
    if (editId !== null) {
      updateEvent(editId, form.name, form.date, form.venue, cap);
      toast.success("Event updated!");
    } else {
      createEvent(form.name, form.date, form.venue, cap);
      toast.success("Event created!");
    }
    setOpen(false);
    resetForm();
  };

  const handleDelete = (id: number) => {
    deleteEvent(id);
    toast.success("Event deleted!");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold font-display text-foreground">Events</h1>
          {canEdit && (
            <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) resetForm(); }}>
              <DialogTrigger asChild>
                <Button onClick={openCreate} className="gradient-accent text-accent-foreground hover:opacity-90 transition-opacity">
                  <Plus className="w-4 h-4 mr-2" />
                  New Event
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="font-display">{editId !== null ? "Edit Event" : "Create Event"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Event Name</Label>
                    <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Event name" required />
                  </div>
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Venue</Label>
                    <Input value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} placeholder="Venue" required />
                  </div>
                  <div className="space-y-2">
                    <Label>Capacity</Label>
                    <Input type="number" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} placeholder="Capacity" required />
                  </div>
                  <Button type="submit" className="w-full gradient-accent text-accent-foreground hover:opacity-90 transition-opacity">
                    {editId !== null ? "Update" : "Create"} Event
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {events.length === 0 ? (
          <Card className="glass-card">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <CalendarDays className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No events yet.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <Card key={event.id} className="glass-card hover:shadow-xl transition-shadow group">
                <CardHeader className="pb-3">
                  <CardTitle className="font-display text-lg">{event.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="w-4 h-4 text-accent" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-accent" />
                    {event.venue}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4 text-accent" />
                    {event.capacity} seats
                  </div>
                  {canEdit && (
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" onClick={() => openEdit(event)}>
                        <Pencil className="w-3.5 h-3.5 mr-1" /> Edit
                      </Button>
                      <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive hover:text-destructive-foreground" onClick={() => handleDelete(event.id)}>
                        <Trash2 className="w-3.5 h-3.5 mr-1" /> Delete
                      </Button>
                    </div>
                  )}
                  {currentUser?.role === "Student" && (() => {
                    const isRegistered = registrations.some(
                      (r) => r.studentId === currentUser.id && r.eventId === event.id
                    );
                    return isRegistered ? (
                      <div className="flex items-center gap-2 pt-2 text-sm text-green-600">
                        <CheckCircle className="w-4 h-4" /> Registered
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        className="mt-2 gradient-accent text-accent-foreground hover:opacity-90 transition-opacity"
                        onClick={() => {
                          const regId = registerForEvent(event.id);
                          if (regId) {
                            toast.success(`Registered! Your ID: ${regId}`);
                          } else {
                            toast.error("Already registered for this event");
                          }
                        }}
                      >
                        <Ticket className="w-3.5 h-3.5 mr-1" /> Register
                      </Button>
                    );
                  })()}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Events;

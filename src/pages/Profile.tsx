import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useAppStore } from "@/store/useAppStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Profile = () => {
  const currentUser = useAppStore((s) => s.currentUser);
  const changePassword = useAppStore((s) => s.changePassword);
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");

  if (!currentUser) return null;

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    if (newPass.length < 4) {
      toast.error("Password must be at least 4 characters");
      return;
    }
    changePassword(newPass);
    setNewPass("");
    setConfirm("");
    toast.success("Password updated!");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <h1 className="text-3xl font-bold font-display text-foreground">Profile</h1>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display">Account Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center text-2xl font-bold text-accent-foreground">
                {currentUser.username[0].toUpperCase()}
              </div>
              <div>
                <p className="text-xl font-semibold text-foreground">{currentUser.username}</p>
                <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-accent/10 text-accent text-sm font-medium">
                  {currentUser.role}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-display">Change Password</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="New password" required />
              </div>
              <div className="space-y-2">
                <Label>Confirm Password</Label>
                <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm password" required />
              </div>
              <Button type="submit" className="gradient-accent text-accent-foreground hover:opacity-90 transition-opacity">
                Update Password
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Profile;

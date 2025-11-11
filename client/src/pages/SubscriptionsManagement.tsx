import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { Plus, Edit, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function SubscriptionsManagement() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "free" as const,
    maxChildren: 3,
    maxStoriesPerDay: 5,
    audioEnabled: true,
    illustrationsEnabled: true,
    price: "0",
    durationDays: 30,
    description: "",
  });

  const { data: plans, isLoading, refetch } = trpc.subscriptions.listPlans.useQuery();
  const createMutation = trpc.subscriptions.createPlan.useMutation();
  const updateMutation = trpc.subscriptions.updatePlan.useMutation();

  const handleSubmit = async () => {
    if (!formData.name || !formData.type) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          ...formData,
          price: parseFloat(formData.price),
        });
        toast.success("Plan updated successfully");
      } else {
        await createMutation.mutateAsync({
          ...formData,
          price: parseFloat(formData.price),
        });
        toast.success("Plan created successfully");
      }
      setIsOpen(false);
      setEditingId(null);
      setFormData({
        name: "",
        type: "free",
        maxChildren: 3,
        maxStoriesPerDay: 5,
        audioEnabled: true,
        illustrationsEnabled: true,
        price: "0",
        durationDays: 30,
        description: "",
      });
      refetch();
    } catch (error) {
      toast.error("Failed to save plan");
    }
  };

  const handleEdit = (plan: any) => {
    setEditingId(plan.id);
    setFormData({
      name: plan.name,
      type: plan.type,
      maxChildren: plan.maxChildren || 3,
      maxStoriesPerDay: plan.maxStoriesPerDay || 5,
      audioEnabled: plan.audioEnabled ?? true,
      illustrationsEnabled: plan.illustrationsEnabled ?? true,
      price: plan.price?.toString() || "0",
      durationDays: plan.durationDays || 30,
      description: plan.description || "",
    });
    setIsOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Subscription Plans</h1>
            <p className="text-muted-foreground mt-2">Manage subscription plans and pricing</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setEditingId(null);
                setFormData({
                  name: "",
                  type: "free",
                  maxChildren: 3,
                  maxStoriesPerDay: 5,
                  audioEnabled: true,
                  illustrationsEnabled: true,
                  price: "0",
                  durationDays: 30,
                  description: "",
                });
              }}>
                <Plus className="mr-2 h-4 w-4" />
                Add Plan
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Plan" : "Create New Plan"}</DialogTitle>
                <DialogDescription>
                  {editingId ? "Update subscription plan details" : "Create a new subscription plan"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <Input
                  placeholder="Plan Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <Select value={formData.type} onValueChange={(value: any) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  placeholder="Max Children"
                  value={formData.maxChildren}
                  onChange={(e) => setFormData({ ...formData, maxChildren: parseInt(e.target.value) })}
                />
                <Input
                  type="number"
                  placeholder="Max Stories Per Day"
                  value={formData.maxStoriesPerDay}
                  onChange={(e) => setFormData({ ...formData, maxStoriesPerDay: parseInt(e.target.value) })}
                />
                <Input
                  type="number"
                  placeholder="Price"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
                <Input
                  type="number"
                  placeholder="Duration (days)"
                  value={formData.durationDays}
                  onChange={(e) => setFormData({ ...formData, durationDays: parseInt(e.target.value) })}
                />
                <Input
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.audioEnabled}
                      onChange={(e) => setFormData({ ...formData, audioEnabled: e.target.checked })}
                    />
                    <span className="text-sm">Audio Enabled</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.illustrationsEnabled}
                      onChange={(e) => setFormData({ ...formData, illustrationsEnabled: e.target.checked })}
                    />
                    <span className="text-sm">Illustrations Enabled</span>
                  </label>
                </div>
                <Button onClick={handleSubmit} className="w-full">
                  {editingId ? "Update" : "Create"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {plans?.map((plan) => (
              <Card key={plan.id} className="border">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg capitalize">{plan.name}</CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(plan)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardDescription className="capitalize">{plan.type} Plan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Max Children:</span>
                      <span className="font-medium">{plan.maxChildren || "Unlimited"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Stories/Day:</span>
                      <span className="font-medium">{plan.maxStoriesPerDay || "Unlimited"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-medium">${plan.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium">{plan.durationDays} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Audio:</span>
                      <span className="font-medium">{plan.audioEnabled ? "✓" : "✗"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Illustrations:</span>
                      <span className="font-medium">{plan.illustrationsEnabled ? "✓" : "✗"}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

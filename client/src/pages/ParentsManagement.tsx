import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function ParentsManagement() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    passwordHash: "",
    subscriptionType: "free" as const,
    maxChildren: 3,
  });

  const { data: parents, isLoading, refetch } = trpc.parents.list.useQuery();
  const createMutation = trpc.parents.create.useMutation();
  const updateMutation = trpc.parents.update.useMutation();
  const deleteMutation = trpc.parents.delete.useMutation();

  const handleSubmit = async () => {
    if (!formData.firstName || !formData.lastName || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          ...formData,
        });
        toast.success("Parent updated successfully");
      } else {
        await createMutation.mutateAsync(formData);
        toast.success("Parent created successfully");
      }
      setIsOpen(false);
      setEditingId(null);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        passwordHash: "",
        subscriptionType: "free",
        maxChildren: 3,
      });
      refetch();
    } catch (error) {
      toast.error("Failed to save parent");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this parent?")) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success("Parent deleted successfully");
        refetch();
      } catch (error) {
        toast.error("Failed to delete parent");
      }
    }
  };

  const handleEdit = (parent: any) => {
    setEditingId(parent.id);
    setFormData({
      firstName: parent.firstName,
      lastName: parent.lastName,
      email: parent.email,
      passwordHash: "",
      subscriptionType: parent.subscriptionType,
      maxChildren: parent.maxChildren,
    });
    setIsOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Parents Management</h1>
            <p className="text-muted-foreground mt-2">Manage parent accounts and subscriptions</p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => {
                setEditingId(null);
                setFormData({
                  firstName: "",
                  lastName: "",
                  email: "",
                  passwordHash: "",
                  subscriptionType: "free",
                  maxChildren: 3,
                });
              }}>
                <Plus className="mr-2 h-4 w-4" />
                Add Parent
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingId ? "Edit Parent" : "Create New Parent"}</DialogTitle>
                <DialogDescription>
                  {editingId ? "Update parent information" : "Add a new parent account"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                />
                <Input
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {!editingId && (
                  <Input
                    type="password"
                    placeholder="Password"
                    value={formData.passwordHash}
                    onChange={(e) => setFormData({ ...formData, passwordHash: e.target.value })}
                  />
                )}
                <Select value={formData.subscriptionType} onValueChange={(value: any) => setFormData({ ...formData, subscriptionType: value })}>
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
          <Card>
            <CardHeader>
              <CardTitle>All Parents</CardTitle>
              <CardDescription>{parents?.length || 0} parent accounts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4">Name</th>
                      <th className="text-left py-3 px-4">Email</th>
                      <th className="text-left py-3 px-4">Subscription</th>
                      <th className="text-left py-3 px-4">Max Children</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parents?.map((parent) => (
                      <tr key={parent.id} className="border-b hover:bg-muted/50">
                        <td className="py-3 px-4">{parent.firstName} {parent.lastName}</td>
                        <td className="py-3 px-4">{parent.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            parent.subscriptionType === "premium" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                          }`}>
                            {parent.subscriptionType}
                          </span>
                        </td>
                        <td className="py-3 px-4">{parent.maxChildren}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            parent.status === "active" ? "bg-blue-100 text-blue-700" : "bg-red-100 text-red-700"
                          }`}>
                            {parent.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(parent)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(parent.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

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

export default function ChildrenManagement() {
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedParentId, setSelectedParentId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    parentId: 0,
    firstName: "",
    avatar: "",
    age: 0,
    preferredLanguage: "fr" as const,
  });

  const { data: parents } = trpc.parents.list.useQuery();
  const { data: children, isLoading, refetch } = trpc.children.listByParent.useQuery(selectedParentId || 0, {
    enabled: selectedParentId !== null,
  });

  const createMutation = trpc.children.create.useMutation();
  const updateMutation = trpc.children.update.useMutation();
  const deleteMutation = trpc.children.delete.useMutation();

  const handleSubmit = async () => {
    if (!formData.firstName || !formData.parentId) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          ...formData,
        });
        toast.success("Child updated successfully");
      } else {
        await createMutation.mutateAsync(formData);
        toast.success("Child created successfully");
      }
      setIsOpen(false);
      setEditingId(null);
      setFormData({
        parentId: selectedParentId || 0,
        firstName: "",
        avatar: "",
        age: 0,
        preferredLanguage: "fr",
      });
      refetch();
    } catch (error) {
      toast.error("Failed to save child");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this child profile?")) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success("Child deleted successfully");
        refetch();
      } catch (error) {
        toast.error("Failed to delete child");
      }
    }
  };

  const handleEdit = (child: any) => {
    setEditingId(child.id);
    setFormData({
      parentId: child.parentId,
      firstName: child.firstName,
      avatar: child.avatar || "",
      age: child.age || 0,
      preferredLanguage: child.preferredLanguage,
    });
    setIsOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Children Management</h1>
            <p className="text-muted-foreground mt-2">Manage child profiles and preferences</p>
          </div>
          {selectedParentId && (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button onClick={() => {
                  setEditingId(null);
                  setFormData({
                    parentId: selectedParentId,
                    firstName: "",
                    avatar: "",
                    age: 0,
                    preferredLanguage: "fr",
                  });
                }}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Child
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingId ? "Edit Child" : "Create New Child"}</DialogTitle>
                  <DialogDescription>
                    {editingId ? "Update child information" : "Add a new child profile"}
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <Input
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                  <Input
                    placeholder="Avatar (emoji or icon)"
                    value={formData.avatar}
                    onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                  />
                  <Input
                    type="number"
                    placeholder="Age"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                  />
                  <Select value={formData.preferredLanguage} onValueChange={(value: any) => setFormData({ ...formData, preferredLanguage: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">Arabic</SelectItem>
                      <SelectItem value="fr">French</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button onClick={handleSubmit} className="w-full">
                    {editingId ? "Update" : "Create"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Parent</CardTitle>
            <CardDescription>Choose a parent to view and manage their children</CardDescription>
          </CardHeader>
          <CardContent>
            <Select value={selectedParentId?.toString() || ""} onValueChange={(value) => setSelectedParentId(parseInt(value))}>
              <SelectTrigger>
                <SelectValue placeholder="Select a parent" />
              </SelectTrigger>
              <SelectContent>
                {parents?.map((parent) => (
                  <SelectItem key={parent.id} value={parent.id.toString()}>
                    {parent.firstName} {parent.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {selectedParentId && (
          <>
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="animate-spin" />
              </div>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Children</CardTitle>
                  <CardDescription>{children?.length || 0} child profiles</CardDescription>
                </CardHeader>
                <CardContent>
                  {children && children.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {children.map((child) => (
                        <Card key={child.id} className="border">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="text-2xl">{child.avatar || "👧"}</span>
                                <div>
                                  <CardTitle className="text-base">{child.firstName}</CardTitle>
                                  <CardDescription>Age {child.age}</CardDescription>
                                </div>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div>
                              <p className="text-sm text-muted-foreground">Language</p>
                              <p className="font-medium capitalize">
                                {child.preferredLanguage === "ar" ? "Arabic" : child.preferredLanguage === "fr" ? "French" : "English"}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1"
                                onClick={() => handleEdit(child)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                className="flex-1"
                                onClick={() => handleDelete(child.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">No children profiles yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

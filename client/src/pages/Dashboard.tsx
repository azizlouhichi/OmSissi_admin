import { useAuth } from "@/_core/hooks/useAuth";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Users, Baby, BookOpen, CreditCard } from "lucide-react";
import { trpc } from "@/lib/trpc";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: parents, isLoading: parentsLoading } = trpc.parents.list.useQuery();
  const { data: subscriptionPlans } = trpc.subscriptions.listPlans.useQuery();
  const { data: payments } = trpc.payments.list.useQuery();

  const totalParents = parents?.length || 0;
  const totalRevenue = payments?.reduce((sum, p) => sum + (p.status === "completed" ? parseFloat(p.amount.toString()) : 0), 0) || 0;
  const premiumParents = parents?.filter(p => p.subscriptionType === "premium").length || 0;

  const stats = [
    {
      title: "Total Parents",
      value: totalParents,
      description: "Active parent accounts",
      icon: Users,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Premium Accounts",
      value: premiumParents,
      description: "Paid subscriptions",
      icon: CreditCard,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Total Revenue",
      value: `$${totalRevenue.toFixed(2)}`,
      description: "Completed payments",
      icon: BookOpen,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Free Accounts",
      value: totalParents - premiumParents,
      description: "Freemium users",
      icon: Baby,
      color: "bg-orange-100 text-orange-700",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-2">Welcome back, {user?.name || "Admin"}!</p>
        </div>

        {parentsLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <Card key={stat.title}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                      <div className={`p-2 rounded-lg ${stat.color}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <p className="text-xs text-muted-foreground">{stat.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Parents</CardTitle>
                  <CardDescription>Latest registered accounts</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {parents?.slice(0, 5).map((parent) => (
                      <div key={parent.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                        <div>
                          <p className="font-medium">{parent.firstName} {parent.lastName}</p>
                          <p className="text-sm text-muted-foreground">{parent.email}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          parent.subscriptionType === "premium" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}>
                          {parent.subscriptionType}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Subscription Plans</CardTitle>
                  <CardDescription>Available plans overview</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {subscriptionPlans?.map((plan) => (
                      <div key={plan.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                        <div>
                          <p className="font-medium capitalize">{plan.name}</p>
                          <p className="text-sm text-muted-foreground">Max {plan.maxChildren} children</p>
                        </div>
                        <span className="font-semibold">${plan.price}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

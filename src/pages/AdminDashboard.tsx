import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getDashboardStats,
  getRecentContacts,
  getRecentQuotes,
  Contact,
  Quote,
  DashboardStats,
} from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { MessageSquare, FileText, Users, TrendingUp } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const StatCard = ({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) => (
  <Card className="border-slate-200">
    <CardContent className="p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
        </div>
        <div className={`${color} p-3 rounded-lg`}>{Icon}</div>
      </div>
    </CardContent>
  </Card>
);

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentContacts, setRecentContacts] = useState<Contact[]>([]);
  const [recentQuotes, setRecentQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const [statsData, contactsData, quotesData] = await Promise.all([
        getDashboardStats(),
        getRecentContacts(5),
        getRecentQuotes(5),
      ]);

      setStats(statsData);
      setRecentContacts(contactsData || []);
      setRecentQuotes(quotesData || []);
      setIsLoading(false);
    };

    loadData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#1B3A6B] border-r-transparent"></div>
          <p className="mt-4 text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-1">Welcome back! Here's your overview</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={
            <Users className="w-6 h-6 text-white" />
          }
          label="Total Contacts"
          value={stats?.total_contacts || 0}
          color="bg-[#1B3A6B]"
        />
        <StatCard
          icon={
            <FileText className="w-6 h-6 text-white" />
          }
          label="Total Quotes"
          value={stats?.total_quotes || 0}
          color="bg-[#00B4D8]"
        />
        <StatCard
          icon={
            <TrendingUp className="w-6 h-6 text-white" />
          }
          label="Pending Quotes"
          value={stats?.pending_quotes || 0}
          color="bg-[#F5A623]"
        />
        <StatCard
          icon={
            <MessageSquare className="w-6 h-6 text-white" />
          }
          label="Total Bookings"
          value={stats?.total_bookings || 0}
          color="bg-green-600"
        />
      </div>

      {/* Tables Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Recent Contacts */}
        <Card className="border-slate-200">
          <CardHeader className="border-b border-slate-200 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-slate-900">
                Recent Contacts
              </CardTitle>
              <Button
                onClick={() => navigate("/admin/contacts")}
                variant="outline"
                size="sm"
                className="text-[#1B3A6B] border-[#1B3A6B]"
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-slate-200">
                  <TableHead className="text-slate-600">Name</TableHead>
                  <TableHead className="text-slate-600">Email</TableHead>
                  <TableHead className="text-slate-600">Service</TableHead>
                  <TableHead className="text-slate-600">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentContacts.length > 0 ? (
                  recentContacts.map((contact) => (
                    <TableRow key={contact.id} className="border-b border-slate-100">
                      <TableCell className="font-medium text-slate-900">
                        {contact.name}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {contact.email || "—"}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {contact.service_category || "—"}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            contact.status === "replied"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {contact.status || "new"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                      No contacts yet
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Quotes */}
        <Card className="border-slate-200">
          <CardHeader className="border-b border-slate-200 pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-slate-900">
                Recent Quotes
              </CardTitle>
              <Button
                onClick={() => navigate("/admin/quotes")}
                variant="outline"
                size="sm"
                className="text-[#1B3A6B] border-[#1B3A6B]"
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-slate-200">
                  <TableHead className="text-slate-600">Name</TableHead>
                  <TableHead className="text-slate-600">Location</TableHead>
                  <TableHead className="text-slate-600">Status</TableHead>
                  <TableHead className="text-slate-600">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentQuotes.length > 0 ? (
                  recentQuotes.map((quote) => (
                    <TableRow key={quote.id} className="border-b border-slate-100">
                      <TableCell className="font-medium text-slate-900">
                        {quote.name}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {quote.location || "—"}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            quote.status === "quoted"
                              ? "bg-blue-100 text-blue-800"
                              : quote.status === "closed"
                              ? "bg-gray-100 text-gray-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {quote.status || "pending"}
                        </span>
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {quote.created_at
                          ? formatDistanceToNow(new Date(quote.created_at), {
                              addSuffix: true,
                            })
                          : "—"}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                      No quotes yet
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

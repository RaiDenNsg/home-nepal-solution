import { useEffect, useState } from "react";
import { getAllQuotes, updateQuoteStatus, Quote } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const getStatusColor = (
  status?: string
): {
  variant: "default" | "secondary" | "destructive" | "outline";
  bg: string;
} => {
  switch (status) {
    case "pending":
      return { variant: "secondary", bg: "bg-yellow-100 text-yellow-800" };
    case "reviewed":
      return { variant: "default", bg: "bg-blue-100 text-blue-800" };
    case "quoted":
      return { variant: "default", bg: "bg-green-100 text-green-800" };
    case "closed":
      return { variant: "outline", bg: "bg-gray-100 text-gray-800" };
    default:
      return { variant: "secondary", bg: "bg-slate-100 text-slate-800" };
  }
};

export const AdminQuotes = () => {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [filteredQuotes, setFilteredQuotes] = useState<Quote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadQuotes();
  }, []);

  useEffect(() => {
    filterQuotes();
  }, [quotes, statusFilter, searchTerm]);

  const loadQuotes = async () => {
    setIsLoading(true);
    const data = await getAllQuotes();
    setQuotes(data || []);
    setIsLoading(false);
  };

  const filterQuotes = () => {
    let filtered = quotes;

    if (statusFilter !== "all") {
      filtered = filtered.filter((q) => q.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (q) =>
          q.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.phone?.includes(searchTerm) ||
          q.location?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredQuotes(filtered);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    const result = await updateQuoteStatus(id, newStatus);

    if (result.success) {
      setQuotes((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q))
      );
      toast({
        title: "Success",
        description: "Quote status updated",
      });
    } else {
      toast({
        title: "Error",
        description: "Failed to update quote status",
        variant: "destructive",
      });
    }
    setUpdatingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Quote Requests</h1>
        <p className="text-slate-600 mt-1">Manage all quote requests</p>
      </div>

      {/* Filters */}
      <Card className="border-slate-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-slate-700 mb-2 block">Search</Label>
              <Input
                placeholder="Search by name, email, location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-slate-300"
              />
            </div>
            <div>
              <Label className="text-slate-700 mb-2 block">Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="border-slate-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="reviewed">Reviewed</SelectItem>
                  <SelectItem value="quoted">Quoted</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button
                onClick={loadQuotes}
                className="w-full bg-[#1B3A6B] hover:bg-[#0f2140]"
              >
                Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quotes Table */}
      <Card className="border-slate-200">
        <CardHeader className="border-b border-slate-200">
          <CardTitle className="text-lg text-slate-900">
            Quotes ({filteredQuotes.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#1B3A6B] border-r-transparent"></div>
                <p className="mt-2 text-slate-600">Loading quotes...</p>
              </div>
            </div>
          ) : filteredQuotes.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-slate-500">
              No quotes found
            </div>
          ) : (
            <>
              {/* Table View - Desktop/Tablet */}
              <div className="hidden sm:block overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b border-slate-200 bg-slate-50">
                      <TableHead className="text-slate-700">Name</TableHead>
                      <TableHead className="text-slate-700">Email</TableHead>
                      <TableHead className="text-slate-700">Phone</TableHead>
                      <TableHead className="text-slate-700">Location</TableHead>
                      <TableHead className="text-slate-700">Services</TableHead>
                      <TableHead className="text-slate-700">Budget</TableHead>
                      <TableHead className="text-slate-700">Timeline</TableHead>
                      <TableHead className="text-slate-700">Status</TableHead>
                      <TableHead className="text-slate-700">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQuotes.map((quote) => (
                      <TableRow
                        key={quote.id}
                        className="border-b border-slate-100 hover:bg-slate-50"
                      >
                        <TableCell className="font-medium text-slate-900">
                          {quote.name}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          <a
                            href={`mailto:${quote.email}`}
                            className="text-[#00B4D8] hover:underline"
                          >
                            {quote.email || "—"}
                          </a>
                        </TableCell>
                        </TableRow>
                      </div>

                        {/* Card View - Mobile */}
                        <div className="sm:hidden space-y-4">
                          {filteredQuotes.map((quote) => (
                            <div key={quote.id} className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                              <div className="flex justify-between items-start gap-2">
                                <div>
                                  <p className="text-xs text-slate-500 uppercase font-semibold">Name</p>
                                  <p className="font-medium text-slate-900">{quote.name}</p>
                                </div>
                                <Select
                                  value={quote.status || "pending"}
                                  onValueChange={(value) =>
                                    handleStatusChange(quote.id, value)
                                  }
                                  disabled={updatingId === quote.id}
                                >
                                  <SelectTrigger className="w-28 border-slate-300 text-xs">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="reviewed">Reviewed</SelectItem>
                                    <SelectItem value="quoted">Quoted</SelectItem>
                                    <SelectItem value="closed">Closed</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="border-t border-slate-100 pt-3 space-y-2 text-sm">
                                <div>
                                  <p className="text-xs text-slate-500 uppercase font-semibold">Email</p>
                                  <a href={`mailto:${quote.email}`} className="text-[#00B4D8] hover:underline">
                                    {quote.email || "—"}
                                  </a>
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500 uppercase font-semibold">Phone</p>
                                  {quote.phone ? (
                                    <a href={`tel:${quote.phone}`} className="text-[#00B4D8] hover:underline">
                                      {quote.phone}
                                    </a>
                                  ) : (
                                    <span className="text-slate-600">—</span>
                                  )}
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500 uppercase font-semibold">Location</p>
                                  <p className="text-slate-600">{quote.location || "—"}</p>
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500 uppercase font-semibold">Services</p>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {quote.services && Array.isArray(quote.services) ? (
                                      quote.services.map((service: string, idx: number) => (
                                        <Badge key={idx} variant="secondary" className="text-xs">
                                          {service}
                                        </Badge>
                                      ))
                                    ) : (
                                      <span className="text-slate-600">—</span>
                                    )}
                                  </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <p className="text-xs text-slate-500 uppercase font-semibold">Budget</p>
                                    <p className="text-slate-600">{quote.budget_range || "—"}</p>
                                  </div>
                                  <div>
                                    <p className="text-xs text-slate-500 uppercase font-semibold">Timeline</p>
                                    <p className="text-slate-600">{quote.timeline || "—"}</p>
                                  </div>
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500 uppercase font-semibold">Date</p>
                                  <p className="text-slate-600">
                                    {quote.created_at
                                      ? formatDistanceToNow(new Date(quote.created_at), {
                                          addSuffix: true,
                                        })
                                      : "—"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                              href={`tel:${quote.phone}`}
                              className="text-[#00B4D8] hover:underline"
                            >
                              {quote.phone}
                            </a>
                          ) : (
                            "—"
                          )}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {quote.location || "—"}
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {quote.services && Array.isArray(quote.services) ? (
                              quote.services.map((service: string, idx: number) => (
                                <Badge
                                  key={idx}
                                  variant="secondary"
                                  className="text-xs"
                                >
                                  {service}
                                </Badge>
                              ))
                            ) : (
                              <span className="text-slate-600">—</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {quote.budget_range || "—"}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {quote.timeline || "—"}
                        </TableCell>
                        <TableCell>
                        <Select
                          value={quote.status || "pending"}
                          onValueChange={(value) =>
                            handleStatusChange(quote.id, value)
                          }
                          disabled={updatingId === quote.id}
                        >
                          <SelectTrigger className="w-32 border-slate-300">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="reviewed">Reviewed</SelectItem>
                            <SelectItem value="quoted">Quoted</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-slate-600 text-sm whitespace-nowrap">
                        {quote.created_at
                          ? formatDistanceToNow(new Date(quote.created_at), {
                              addSuffix: true,
                            })
                          : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

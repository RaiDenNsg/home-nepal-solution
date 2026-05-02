import { useEffect, useState } from "react";
import { getAllContacts, updateContactStatus, Contact } from "@/lib/api";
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
import { formatDistanceToNow } from "date-fns";
import { CheckCircle2, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const AdminContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    filterContacts();
  }, [contacts, statusFilter, searchTerm]);

  const loadContacts = async () => {
    setIsLoading(true);
    const data = await getAllContacts();
    setContacts(data || []);
    setIsLoading(false);
  };

  const filterContacts = () => {
    let filtered = contacts;

    if (statusFilter !== "all") {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.phone?.includes(searchTerm)
      );
    }

    setFilteredContacts(filtered);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    const result = await updateContactStatus(id, newStatus);

    if (result.success) {
      setContacts((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
      );
      toast({
        title: "Success",
        description: "Contact status updated",
      });
    } else {
      toast({
        title: "Error",
        description: "Failed to update contact status",
        variant: "destructive",
      });
    }
    setUpdatingId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Contacts</h1>
        <p className="text-slate-600 mt-1">Manage all contact inquiries</p>
      </div>

      {/* Filters */}
      <Card className="border-slate-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label className="text-slate-700 mb-2 block">Search</Label>
              <Input
                placeholder="Search by name, email, or phone..."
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
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="read">Read</SelectItem>
                  <SelectItem value="replied">Replied</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button
                onClick={loadContacts}
                className="w-full bg-[#1B3A6B] hover:bg-[#0f2140]"
              >
                Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contacts Table */}
      <Card className="border-slate-200">
        <CardHeader className="border-b border-slate-200">
          <CardTitle className="text-lg text-slate-900">
            Contacts ({filteredContacts.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-[#1B3A6B] border-r-transparent"></div>
                <p className="mt-2 text-slate-600">Loading contacts...</p>
              </div>
            </div>
          ) : filteredContacts.length === 0 ? (
            <div className="flex items-center justify-center py-12 text-slate-500">
              No contacts found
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
                      <TableHead className="text-slate-700">Service</TableHead>
                      <TableHead className="text-slate-700">Message</TableHead>
                      <TableHead className="text-slate-700">Status</TableHead>
                      <TableHead className="text-slate-700">Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredContacts.map((contact) => (
                      <TableRow key={contact.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <TableCell className="font-medium text-slate-900">
                          {contact.name}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-[#00B4D8] hover:underline"
                          >
                            {contact.email || "—"}
                          </a>
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {contact.phone ? (
                            <a
                              href={`tel:${contact.phone}`}
                              className="text-[#00B4D8] hover:underline"
                            >
                              {contact.phone}
                            </a>
                          ) : (
                            "—"
                          )}
                        </TableCell>
                        <TableCell className="text-slate-600">
                          {contact.service_category || "—"}
                        </TableCell>
                        <TableCell className="text-slate-600 max-w-xs truncate">
                          {contact.message || "—"}
                        </TableCell>
                        <TableCell>
                          <Select
                            value={contact.status || "new"}
                            onValueChange={(value) =>
                              handleStatusChange(contact.id, value)
                            }
                            disabled={updatingId === contact.id}
                          >
                            <SelectTrigger className="w-32 border-slate-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">New</SelectItem>
                              <SelectItem value="read">Read</SelectItem>
                              <SelectItem value="replied">Replied</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-slate-600 text-sm">
                          {contact.created_at
                            ? formatDistanceToNow(new Date(contact.created_at), {
                                addSuffix: true,
                              })
                            : "—"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Card View - Mobile */}
              <div className="sm:hidden space-y-4">
                {filteredContacts.map((contact) => (
                  <div key={contact.id} className="bg-white border border-slate-200 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-semibold">Name</p>
                        <p className="font-medium text-slate-900">{contact.name}</p>
                      </div>
                      <Select
                        value={contact.status || "new"}
                        onValueChange={(value) =>
                          handleStatusChange(contact.id, value)
                        }
                        disabled={updatingId === contact.id}
                      >
                        <SelectTrigger className="w-28 border-slate-300 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="read">Read</SelectItem>
                          <SelectItem value="replied">Replied</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="border-t border-slate-100 pt-3 space-y-2 text-sm">
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-semibold">Email</p>
                        <a href={`mailto:${contact.email}`} className="text-[#00B4D8] hover:underline">
                          {contact.email || "—"}
                        </a>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-semibold">Phone</p>
                        {contact.phone ? (
                          <a href={`tel:${contact.phone}`} className="text-[#00B4D8] hover:underline">
                            {contact.phone}
                          </a>
                        ) : (
                          <span className="text-slate-600">—</span>
                        )}
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-semibold">Service</p>
                        <p className="text-slate-600">{contact.service_category || "—"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-semibold">Message</p>
                        <p className="text-slate-600 line-clamp-2">{contact.message || "—"}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-semibold">Date</p>
                        <p className="text-slate-600">
                          {contact.created_at
                            ? formatDistanceToNow(new Date(contact.created_at), {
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
        </CardContent>
      </Card>
    </div>
  );
};

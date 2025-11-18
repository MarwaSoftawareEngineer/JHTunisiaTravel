import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { useToast } from "../../hooks/use-toast";
import { useLanguage } from "../../contexts/LanguageContext";

interface Booking {
  id: string;
  tour_id: string;
  full_name: string;
  email: string;
  phone: string;
  booking_date: string;
  guests: number;
  total_price: number;
  status: string | null;
  special_requests: string | null;
  created_at: string;
  tours: {
    title: string;
  };
}

const AdminBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    loadStaticBookings();
  }, []);

  // --- STATIC BOOKINGS ---
  const loadStaticBookings = () => {
    const data: Booking[] = [
      {
        id: "1",
        tour_id: "101",
        full_name: "John Doe",
        email: "john@example.com",
        phone: "+216 50 123 456",
        booking_date: "2025-02-12",
        guests: 2,
        total_price: 500,
        status: "confirmed",
        special_requests: null,
        created_at: "2025-01-20",
        tours: { title: "Sahara Desert Adventure" },
      },
      {
        id: "2",
        tour_id: "102",
        full_name: "Leila Ben Ali",
        email: "leila@example.com",
        phone: "+216 20 998 742",
        booking_date: "2025-01-28",
        guests: 4,
        total_price: 360,
        status: "pending",
        special_requests: "Vegetarian meal",
        created_at: "2025-01-10",
        tours: { title: "Carthage & Sidi Bou Saïd Tour" },
      },
      {
        id: "3",
        tour_id: "103",
        full_name: "Mark Smith",
        email: "mark@example.com",
        phone: "+216 98 445 221",
        booking_date: "2025-02-03",
        guests: 1,
        total_price: 110,
        status: "cancelled",
        special_requests: null,
        created_at: "2025-01-18",
        tours: { title: "Kairouan Heritage Tour" },
      },
    ];

    setBookings(data);
  };

  const updateStatus = async (bookingId: string, newStatus: string) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      )
    );

    toast({
      title: "Success",
      description: "Booking status updated",
    });
  };

  const getStatusBadge = (status: string | null) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "outline",
      confirmed: "default",
      cancelled: "destructive",
    };
    const label = status || "pending";
    return <Badge variant={variants[label] || "secondary"}>{label}</Badge>;
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Manage Bookings</h2>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Tour</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Guests</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8">
                  No bookings found
                </TableCell>
              </TableRow>
            ) : (
              bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{booking.full_name}</p>
                      <p className="text-sm text-muted-foreground">{booking.email}</p>
                      <p className="text-sm text-muted-foreground">{booking.phone}</p>
                    </div>
                  </TableCell>
                  <TableCell>{booking.tours?.title}</TableCell>
                  <TableCell>{new Date(booking.booking_date).toLocaleDateString()}</TableCell>
                  <TableCell>{booking.guests}</TableCell>
                  <TableCell>${booking.total_price}</TableCell>
                  <TableCell>{getStatusBadge(booking.status || "pending")}</TableCell>
                  <TableCell>
                    <Select
                      value={booking.status || "pending"}
                      onValueChange={(value) => updateStatus(booking.id, value)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AdminBookings;

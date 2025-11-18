import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useToast } from "../hooks/use-toast";
import { useLanguage } from "../contexts/LanguageContext";
import { Header } from "../components/Header";
import AdminTours from "../components/admin/AdminTours";
import AdminBookings from "../components/admin/AdminBookings";

const Admin = () => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();

  // --- STATIC DATA ---
  const staticTours = [
    {
      id: 1,
      title: "Sahara Desert Adventure",
      price: 250,
      location: "Douz",
      duration: "3 days",
      seats: 12,
    },
    {
      id: 2,
      title: "Carthage & Sidi Bou Saïd Tour",
      price: 90,
      location: "Tunis",
      duration: "1 day",
      seats: 20,
    },
    {
      id: 3,
      title: "Kairouan Heritage Tour",
      price: 110,
      location: "Kairouan",
      duration: "1 day",
      seats: 15,
    },
  ];

  const staticBookings = [
    {
      id: 1,
      customer: "John Doe",
      tour: "Sahara Desert Adventure",
      seats: 2,
      date: "2025-02-12",
      status: "confirmed",
    },
    {
      id: 2,
      customer: "Leila Ben Ali",
      tour: "Carthage & Sidi Bou Saïd Tour",
      seats: 4,
      date: "2025-01-28",
      status: "pending",
    },
    {
      id: 3,
      customer: "Mark Smith",
      tour: "Kairouan Heritage Tour",
      seats: 1,
      date: "2025-02-03",
      status: "cancelled",
    },
  ];

  // --- SIMULATE ADMIN ---
  useEffect(() => {
    setIsAdmin(true);
  }, []);

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">
          {t("appName")} Admin Dashboard
        </h1>

        <Tabs defaultValue="tours" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="tours">{t("tours")} Management</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
          </TabsList>

          <TabsContent value="tours" className="mt-6">
            <AdminTours />
          </TabsContent>

          <TabsContent value="bookings" className="mt-6">
            <AdminBookings />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Admin;

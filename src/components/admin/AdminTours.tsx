import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import TourDialog from "./TourDialog";
import ToursTable from "./ToursTable";
import { useToast } from "../ui/use-toast";
import { Button } from "../ui/button";
import { useLanguage } from "../../contexts/LanguageContext";

export interface TourData {
  id?: string;
  title: string;
  location: string;
  category: string;
  duration: string;
  price: number;
  description: string;
  image_url?: string | null;
  rating?: number | null;
  reviews?: number | null;
  highlights?: string[] | null;
  included?: string[] | null;
  not_included?: string[] | null;
  meeting_point?: string | null;
  cancellation_policy?: string | null;
  itinerary?: any;
  created_at?: string;
  updated_at?: string;
}

const AdminTours = () => {
  const [tours, setTours] = useState<TourData[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTour, setEditingTour] = useState<TourData | null>(null);
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    loadStaticTours();
  }, []);

  // --- STATIC TOURS ---
  const loadStaticTours = () => {
    const data: TourData[] = [
      {
        id: "1",
        title: "Sahara Desert Adventure",
        location: "Douz",
        category: "Adventure",
        duration: "3 days",
        price: 250,
        description: "Explore the Sahara desert with professional guides.",
        rating: 4.8,
        reviews: 120,
        highlights: ["Camel ride", "Desert camping", "4x4 exploration"],
        included: ["Transport", "Guide", "Meals"],
        not_included: ["Drinks", "Personal expenses"],
      },
      {
        id: "2",
        title: "Carthage & Sidi Bou Saïd Tour",
        location: "Tunis",
        category: "Cultural",
        duration: "1 day",
        price: 90,
        description: "Visit Carthage ruins and the beautiful village of Sidi Bou Saïd.",
        rating: 4.6,
        reviews: 85,
        highlights: ["Historical sites", "Blue & white village", "Panoramic views"],
        included: ["Transport", "Guide"],
      },
      {
        id: "3",
        title: "Kairouan Heritage Tour",
        location: "Kairouan",
        category: "Cultural",
        duration: "1 day",
        price: 110,
        description: "Discover the religious capital of Tunisia with guided tours.",
        rating: 4.7,
        reviews: 40,
      },
    ];

    setTours(data);
  };

  const handleEdit = (tour: TourData) => {
    setEditingTour(tour);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this tour?")) return;

    setTours((prev) => prev.filter((t) => t.id !== id));

    toast({
      title: "Success",
      description: "Tour deleted successfully",
    });
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setEditingTour(null);
  };

  const handleSuccess = (updatedData?: TourData) => {
    if (editingTour) {
      // Update an existing tour
      setTours((prev) =>
        prev.map((t) => (t.id === editingTour.id ? { ...t, ...updatedData } : t))
      );
    } else if (updatedData) {
      // Add a new tour
      setTours((prev) => [...prev, { ...updatedData, id: Date.now().toString() }]);
    }

    handleDialogClose();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Manage {t('tours')}</h2>
        <Button onClick={() => setIsDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add New {t('tour')}
        </Button>
      </div>

      <ToursTable
        tours={tours}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <TourDialog
        open={isDialogOpen}
        onOpenChange={handleDialogClose}
        tour={editingTour}
        onSuccess={handleSuccess}
      />
    </div>
  );
};

export default AdminTours;

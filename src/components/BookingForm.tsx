import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Calendar, Users, Phone, Mail, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { useLanguage } from '../contexts/LanguageContext';

const bookingSchema = z.object({
  fullName: z.string()
    .trim()
    .min(2, { message: 'Name must be at least 2 characters' })
    .max(100, { message: 'Name must be less than 100 characters' }),
  email: z.string()
    .trim()
    .email({ message: 'Invalid email address' })
    .max(255, { message: 'Email must be less than 255 characters' }),
  phone: z.string()
    .trim()
    .min(8, { message: 'Phone number must be at least 8 digits' })
    .max(20, { message: 'Phone number must be less than 20 characters' })
    .regex(/^[0-9+\s()-]+$/, { message: 'Invalid phone number format' }),
  date: z.string()
    .min(1, { message: 'Please select a date' }),
  guests: z.number()
    .min(1, { message: 'At least 1 guest is required' })
    .max(20, { message: 'Maximum 20 guests per booking' }),
  specialRequests: z.string()
    .max(500, { message: 'Special requests must be less than 500 characters' })
    .optional()
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  tourTitle: string;
  price: number;
}

export const BookingForm = ({ tourTitle, price }: BookingFormProps) => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guests: 1
    }
  });

  const guests = watch('guests') || 1;
  const totalPrice = price * guests;

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Booking Request Submitted!', {
        description: 'We will contact you shortly to confirm your booking.'
      });
      
      reset();
    } catch (error) {
      toast.error('Booking Failed', {
        description: 'Please try again or contact us directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Card className="sticky top-20 shadow-glow">
      <CardHeader className="bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardTitle className="text-2xl font-playfair">{t('bookThisTour')}</CardTitle>
        <div className="flex items-baseline gap-2 pt-2">
          <span className="text-3xl font-playfair font-black text-primary">${totalPrice}</span>
          <span className="text-muted-foreground text-sm">{t('totalPrice')}</span>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {t('fullName')} *
            </Label>
            <Input
              id="fullName"
              {...register('fullName')}
              placeholder={t('fullNamePlaceholder')}
              className={errors.fullName ? 'border-destructive' : ''}
            />
            {errors.fullName && (
              <p className="text-sm text-destructive">{errors.fullName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {t('emailAddress')} *
            </Label>
            <Input
              id="email"
              type="email"
              {...register('email')}
              placeholder={t('emailPlaceholder')}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {t('phoneNumber')} *
            </Label>
            <Input
              id="phone"
              type="tel"
              {...register('phone')}
              placeholder={t('phonePlaceholder')}
              className={errors.phone ? 'border-destructive' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="date" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {t('tourDate')} *
            </Label>
            <Input
              id="date"
              type="date"
              min={today}
              {...register('date')}
              className={errors.date ? 'border-destructive' : ''}
            />
            {errors.date && (
              <p className="text-sm text-destructive">{errors.date.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="guests" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {t('numberOfGuests')} *
            </Label>
            <Input
              id="guests"
              type="number"
              min="1"
              max="20"
              {...register('guests', { valueAsNumber: true })}
              className={errors.guests ? 'border-destructive' : ''}
            />
            {errors.guests && (
              <p className="text-sm text-destructive">{errors.guests.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialRequests">
              {t('specialRequests')}
            </Label>
            <Textarea
              id="specialRequests"
              {...register('specialRequests')}
              placeholder={t('specialRequestsPlaceholder')}
              rows={3}
              maxLength={500}
              className={errors.specialRequests ? 'border-destructive' : ''}
            />
            {errors.specialRequests && (
              <p className="text-sm text-destructive">{errors.specialRequests.message}</p>
            )}
          </div>

          <div className="pt-4 space-y-3">
            <div className="bg-muted/50 p-3 rounded-lg space-y-1">
              <div className="flex justify-between text-sm">
                <span>{t('pricePerPerson')}:</span>
                <span className="font-semibold">${price}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>{t('numberOfGuests')}:</span>
                <span className="font-semibold">{guests}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>{t('total')}:</span>
                <span className="text-primary">${totalPrice}</span>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold"
              disabled={isSubmitting}
            >
              {isSubmitting ? t('processing') : t('bookNow')}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              {t('bookingTerms')}
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBookingStore } from '@/store/bookingStore';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Users } from 'lucide-react';

const BookingModal = ({ room, open, onClose }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [errors, setErrors] = useState({});
  const [isChecking, setIsChecking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const { checkAvailability, addBooking } = useBookingStore();
  const navigate = useNavigate();

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const validate = () => {
    const newErrors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (!startDate) {
      newErrors.startDate = 'Check-in date is required';
    } else if (new Date(startDate) < today) {
      newErrors.startDate = 'Check-in date cannot be in the past';
    }
    
    if (!endDate) {
      newErrors.endDate = 'Check-out date is required';
    } else if (new Date(endDate) <= new Date(startDate)) {
      newErrors.endDate = 'Check-out must be after check-in';
    }
    
    return newErrors;
  };

  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights * room.price;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsChecking(true);
    
    setTimeout(() => {
      const isAvailable = checkAvailability(room.id, startDate, endDate);
      
      if (!isAvailable) {
        setErrors({ general: 'Room is not available for selected dates' });
        setIsChecking(false);
        return;
      }

      addBooking({
        roomId: room.id,
        roomName: room.name,
        startDate,
        endDate,
        totalPrice: calculateTotal()
      });

      setBookingSuccess(true);
      setIsChecking(false);
    }, 800);
  };

  const handleViewBookings = () => {
    navigate('/my-bookings');
    onClose();
  };

  const handleClose = () => {
    setStartDate('');
    setEndDate('');
    setErrors({});
    setBookingSuccess(false);
    onClose();
  };

  if (bookingSuccess) {
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
            <DialogTitle className="text-2xl">Booking Confirmed!</DialogTitle>
            <DialogDescription className="text-center">
              Your room has been successfully booked.
            </DialogDescription>
            <div className="flex flex-col gap-2 w-full pt-4">
              <Button onClick={handleViewBookings} className="w-full">
                View My Bookings
              </Button>
              <Button variant="outline" onClick={handleClose} className="w-full">
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Book {room.name}</DialogTitle>
          <DialogDescription>
            Select your check-in and check-out dates
          </DialogDescription>
        </DialogHeader>
        
        <div className="rounded-lg bg-muted p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-primary">${room.price}</span>
            <span className="text-sm text-muted-foreground">/night</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>Capacity: {room.capacity} guests</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {room.amenities.map((amenity) => (
              <Badge key={amenity} variant="secondary">
                {amenity}
              </Badge>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="startDate">Check-in Date</Label>
            <Input
              id="startDate"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              min={getTodayDate()}
            />
            {errors.startDate && (
              <p className="text-sm text-destructive">{errors.startDate}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="endDate">Check-out Date</Label>
            <Input
              id="endDate"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate || getTodayDate()}
            />
            {errors.endDate && (
              <p className="text-sm text-destructive">{errors.endDate}</p>
            )}
          </div>

          {errors.general && (
            <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
              {errors.general}
            </div>
          )}

          {startDate && endDate && !errors.startDate && !errors.endDate && (
            <div className="rounded-lg bg-primary/10 p-4 flex items-center justify-between">
              <span className="font-medium">Total:</span>
              <span className="text-2xl font-bold text-primary">
                ${calculateTotal()}
              </span>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isChecking}>
              {isChecking ? 'Checking...' : 'Confirm Booking'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;

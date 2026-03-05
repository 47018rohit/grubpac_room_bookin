import { useMemo } from 'react';
import Navbar from '@/components/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useBookingStore } from '@/store/bookingStore';
import { Calendar, Moon, DollarSign } from 'lucide-react';

const MyBookings = () => {
  const bookings = useBookingStore((state) => state.bookings);

  const sortedBookings = useMemo(() => {
    return [...bookings].sort((a, b) => 
      new Date(b.bookedAt) - new Date(a.bookedAt)
    );
  }, [bookings]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateNights = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <>
      <Navbar>
        <div />
      </Navbar>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">My Bookings</h1>
        
        {sortedBookings.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 space-y-2">
              <Calendar className="h-12 w-12 text-muted-foreground" />
              <p className="text-muted-foreground">You haven't made any bookings yet.</p>
              <p className="text-sm text-muted-foreground">Visit the dashboard to book a room!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {sortedBookings.map((booking) => (
              <Card key={booking.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl">{booking.roomName}</CardTitle>
                    <Badge className="bg-green-500">Confirmed</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Check-in</p>
                        <p className="font-medium">{formatDate(booking.startDate)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Check-out</p>
                        <p className="font-medium">{formatDate(booking.endDate)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Moon className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Nights</p>
                        <p className="font-medium">
                          {calculateNights(booking.startDate, booking.endDate)}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-primary" />
                      <span className="text-2xl font-bold text-primary">
                        ${booking.totalPrice}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Booked on {formatDate(booking.bookedAt)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default MyBookings;

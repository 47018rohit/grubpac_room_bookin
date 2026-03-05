import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useBookingStore = create(
  persist(
    (set, get) => ({
      bookings: [],
      
      addBooking: (booking) => {
        const newBooking = {
          ...booking,
          id: Date.now().toString(),
          bookedAt: new Date().toISOString(),
        };
        set((state) => ({
          bookings: [...state.bookings, newBooking],
        }));
        return newBooking;
      },
      
      checkAvailability: (roomId, startDate, endDate) => {
        const bookings = get().bookings;
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        return !bookings.some((booking) => {
          if (booking.roomId !== roomId) return false;
          const bookingStart = new Date(booking.startDate);
          const bookingEnd = new Date(booking.endDate);
          return start <= bookingEnd && end >= bookingStart;
        });
      },
    }),
    {
      name: 'booking-storage',
    }
  )
);

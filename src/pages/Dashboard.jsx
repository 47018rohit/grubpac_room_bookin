import { useState, useEffect, useMemo } from 'react';
import { FixedSizeGrid as Grid } from 'react-window';
import Navbar from '@/components/Navbar';
import RoomCard from '@/components/RoomCard';
import BookingModal from '@/components/BookingModal';
import DateRangeFilter from '@/components/DateRangeFilter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useBookingStore } from '@/store/bookingStore';
import { getRooms } from '@/services/roomService';
import { Loader2 } from 'lucide-react';

const Dashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [filterStartDate, setFilterStartDate] = useState('');
  const [filterEndDate, setFilterEndDate] = useState('');
  const [gridDimensions, setGridDimensions] = useState({ width: 1250, height: 800 });
  
  const checkAvailability = useBookingStore((state) => state.checkAvailability);

  useEffect(() => {
    loadRooms();
    updateGridDimensions();
    window.addEventListener('resize', updateGridDimensions);
    return () => window.removeEventListener('resize', updateGridDimensions);
  }, []);

  const updateGridDimensions = () => {
    const width = Math.min(window.innerWidth - 32, 1200);
    const height = window.innerHeight - 200;
    setGridDimensions({ width, height });
  };

  const loadRooms = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getRooms();
      setRooms(data);
    } catch (err) {
      setError('Failed to load rooms. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredRooms = useMemo(() => {
    if (!filterStartDate || !filterEndDate) {
      return rooms;
    }
    
    return rooms.filter(room => 
      checkAvailability(room.id, filterStartDate, filterEndDate)
    );
  }, [rooms, filterStartDate, filterEndDate, checkAvailability]);

  const handleFilterChange = (startDate, endDate) => {
    setFilterStartDate(startDate);
    setFilterEndDate(endDate);
  };

  const handleBook = (room) => {
    setSelectedRoom(room);
  };

  const handleCloseModal = () => {
    setSelectedRoom(null);
  };

  const getColumnCount = () => {
    if (gridDimensions.width >= 1024) return 3;
    if (gridDimensions.width >= 768) return 2;
    return 1;
  };

  const columnCount = getColumnCount();
  const columnWidth = gridDimensions.width / columnCount;
  const rowHeight = 500;
  const rowCount = Math.ceil(filteredRooms.length / columnCount);

  const Cell = ({ columnIndex, rowIndex, style }) => {
    const index = rowIndex * columnCount + columnIndex;
    if (index >= filteredRooms.length) return null;
    
    const room = filteredRooms[index];
    return (
      <div style={style} className="p-3">
        <RoomCard room={room} onBook={handleBook} />
      </div>
    );
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2 text-muted-foreground">Loading rooms...</span>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <p className="text-destructive">{error}</p>
            <Button onClick={loadRooms}>Retry</Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar>
        <DateRangeFilter 
          onFilterChange={handleFilterChange}
          startDate={filterStartDate}
          endDate={filterEndDate}
        />
      </Navbar>
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Available Rooms</h1>
          <Badge variant="secondary" className="text-base">
            {filteredRooms.length} {filteredRooms.length === 1 ? 'room' : 'rooms'}
          </Badge>
        </div>
        
        {filteredRooms.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            {filterStartDate && filterEndDate 
              ? 'No rooms available for the selected dates.'
              : 'No rooms available at the moment.'}
          </div>
        ) : (
          <div className="flex justify-center">
            <Grid
              columnCount={columnCount}
              columnWidth={columnWidth}
              height={gridDimensions.height}
              rowCount={rowCount}
              rowHeight={rowHeight}
              width={gridDimensions.width}
              className="scrollbar-thin"
            >
              {Cell}
            </Grid>
          </div>
        )}
      </div>
      
      {selectedRoom && (
        <BookingModal 
          room={selectedRoom} 
          open={!!selectedRoom}
          onClose={handleCloseModal} 
        />
      )}
    </>
  );
};

export default Dashboard;

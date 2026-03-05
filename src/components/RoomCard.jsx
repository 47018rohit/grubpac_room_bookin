import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users } from 'lucide-react';

const RoomCard = ({ room, onBook }) => {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg">
      <img 
        src={room.image} 
        alt={room.name} 
        className="h-48 w-full object-cover"
      />
      <CardHeader>
        <CardTitle className="text-xl">{room.name}</CardTitle>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">${room.price}</span>
          <span className="text-sm text-muted-foreground">/night</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <Users className="h-4 w-4" />
          <span>Capacity: {room.capacity} guests</span>
        </div>
        <div className="flex overflow-x-auto gap-2 no-scrollbar">
          {room.amenities.map((amenity) => (
            <Badge key={amenity} variant="secondary" className={"text-nowrap"}>
              {amenity}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => onBook(room)}>
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
};

export default RoomCard;

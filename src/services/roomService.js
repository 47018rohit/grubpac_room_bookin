// Mock room data
const mockRooms = [
  { id: '1', name: 'Deluxe Suite', price: 150, capacity: 2, amenities: ['WiFi', 'TV', 'AC'], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=200&fit=crop' },
  { id: '2', name: 'Executive Room', price: 200, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'], image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=200&fit=crop' },
  { id: '3', name: 'Standard Room', price: 100, capacity: 2, amenities: ['WiFi', 'TV'], image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=300&h=200&fit=crop' },
  { id: '4', name: 'Presidential Suite', price: 350, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop' },
  { id: '5', name: 'Family Room', price: 180, capacity: 4, amenities: ['WiFi', 'TV', 'AC'], image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&h=200&fit=crop' },
  { id: '6', name: 'Budget Room', price: 75, capacity: 1, amenities: ['WiFi'], image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=300&h=200&fit=crop' },

  // 50 additional rooms
  { id: '7',  name: 'Ocean View Suite',      price: 280, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Balcony'],              image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop' },
  { id: '8',  name: 'Garden Room',           price: 120, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                         image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=300&h=200&fit=crop' },
  { id: '9',  name: 'Penthouse Suite',       price: 500, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Private Pool'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300&h=200&fit=crop' },
  { id: '10', name: 'Junior Suite',          price: 170, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'],             image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=200&fit=crop' },
  { id: '11', name: 'Twin Room',             price: 110, capacity: 2, amenities: ['WiFi', 'TV'],                               image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=300&h=200&fit=crop' },
  { id: '12', name: 'Honeymoon Suite',       price: 320, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Jacuzzi', 'Mini Bar'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop' },
  { id: '13', name: 'Business Room',         price: 160, capacity: 1, amenities: ['WiFi', 'TV', 'AC', 'Work Desk'],           image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=200&fit=crop' },
  { id: '14', name: 'Poolside Cabana',       price: 230, capacity: 3, amenities: ['WiFi', 'AC', 'Pool Access'],               image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop' },
  { id: '15', name: 'Mountain View Room',    price: 140, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Balcony'],             image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&h=200&fit=crop' },
  { id: '16', name: 'Classic Double Room',   price: 105, capacity: 2, amenities: ['WiFi', 'TV'],                              image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=300&h=200&fit=crop' },
  { id: '17', name: 'Luxury Villa',          price: 620, capacity: 6, amenities: ['WiFi', 'TV', 'AC', 'Private Pool', 'Kitchen', 'Jacuzzi'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300&h=200&fit=crop' },
  { id: '18', name: 'Cozy Single Room',      price: 80,  capacity: 1, amenities: ['WiFi', 'TV'],                              image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=300&h=200&fit=crop' },
  { id: '19', name: 'Grand Ballroom Suite',  price: 450, capacity: 5, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi'], image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=200&fit=crop' },
  { id: '20', name: 'Loft Room',             price: 195, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'],            image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=200&fit=crop' },
  { id: '21', name: 'Spa Suite',             price: 370, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Jacuzzi', 'Spa Access'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop' },
  { id: '22', name: 'Rooftop Room',          price: 260, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Balcony'],             image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop' },
  { id: '23', name: 'Accessible Room',       price: 95,  capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=300&h=200&fit=crop' },
  { id: '24', name: 'Studio Apartment',      price: 210, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Kitchen'],             image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&h=200&fit=crop' },
  { id: '25', name: 'Sunset View Suite',     price: 295, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=300&h=200&fit=crop' },
  { id: '26', name: 'Forest Retreat Room',   price: 130, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=300&h=200&fit=crop' },
  { id: '27', name: 'Heritage Room',         price: 155, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300&h=200&fit=crop' },
  { id: '28', name: 'Tropical Bungalow',     price: 240, capacity: 3, amenities: ['WiFi', 'AC', 'Balcony', 'Pool Access'],    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=200&fit=crop' },
  { id: '29', name: 'City View Room',        price: 145, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=200&fit=crop' },
  { id: '30', name: 'Superior Double',       price: 135, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=300&h=200&fit=crop' },
  { id: '31', name: 'Ambassador Suite',      price: 410, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Butler Service'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop' },
  { id: '32', name: 'Lakeside Room',         price: 175, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Balcony'],             image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop' },
  { id: '33', name: 'Terrace Suite',         price: 310, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Terrace'], image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&h=200&fit=crop' },
  { id: '34', name: 'Compact Single',        price: 70,  capacity: 1, amenities: ['WiFi'],                                    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=300&h=200&fit=crop' },
  { id: '35', name: 'Royal Suite',           price: 550, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Private Pool', 'Butler Service'], image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300&h=200&fit=crop' },
  { id: '36', name: 'Wellness Room',         price: 190, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Spa Access'],          image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=300&h=200&fit=crop' },
  { id: '37', name: 'Connecting Rooms',      price: 220, capacity: 4, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=200&fit=crop' },
  { id: '38', name: 'Beachfront Room',       price: 300, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Beach Access'],        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=200&fit=crop' },
  { id: '39', name: 'Attic Suite',           price: 185, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'],            image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=300&h=200&fit=crop' },
  { id: '40', name: 'Club Room',             price: 250, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Club Lounge Access'], image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop' },
  { id: '41', name: 'Panoramic Suite',       price: 340, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Balcony'], image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop' },
  { id: '42', name: 'Economy Room',          price: 65,  capacity: 1, amenities: ['WiFi'],                                    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&h=200&fit=crop' },
  { id: '43', name: 'Premier Room',          price: 215, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar'],            image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=300&h=200&fit=crop' },
  { id: '44', name: 'Courtyard Room',        price: 115, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300&h=200&fit=crop' },
  { id: '45', name: 'Signature Suite',       price: 390, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi'], image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=300&h=200&fit=crop' },
  { id: '46', name: 'Garden Terrace Room',   price: 165, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Terrace'],             image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=200&fit=crop' },
  { id: '47', name: 'Corner Room',           price: 125, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=200&fit=crop' },
  { id: '48', name: 'Sky Suite',             price: 480, capacity: 4, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Balcony'], image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=300&h=200&fit=crop' },
  { id: '49', name: 'Lagoon Bungalow',       price: 275, capacity: 2, amenities: ['WiFi', 'AC', 'Pool Access', 'Balcony'],    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300&h=200&fit=crop' },
  { id: '50', name: 'Vintage Room',          price: 145, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop' },
  { id: '51', name: 'Duplex Suite',          price: 430, capacity: 5, amenities: ['WiFi', 'TV', 'AC', 'Mini Bar', 'Jacuzzi', 'Kitchen'], image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=300&h=200&fit=crop' },
  { id: '52', name: 'Harbour View Room',     price: 200, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Balcony'],             image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=300&h=200&fit=crop' },
  { id: '53', name: 'Deluxe Twin',           price: 160, capacity: 2, amenities: ['WiFi', 'TV', 'AC'],                        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=300&h=200&fit=crop' },
  { id: '54', name: 'Safari Tent Room',      price: 235, capacity: 2, amenities: ['WiFi', 'AC', 'Unique Experience'],         image: 'https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=300&h=200&fit=crop' },
  { id: '55', name: 'Chalet Room',           price: 190, capacity: 3, amenities: ['WiFi', 'TV', 'AC', 'Fireplace'],           image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&h=200&fit=crop' },
  { id: '56', name: 'Cabana Suite',          price: 270, capacity: 2, amenities: ['WiFi', 'TV', 'AC', 'Pool Access', 'Mini Bar'], image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=300&h=200&fit=crop' },
];

export const getRooms = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockRooms), 500);
  });
};

export const getRoomById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const room = mockRooms.find(r => r.id === id);
      room ? resolve(room) : reject(new Error('Room not found'));
    }, 300);
  });
};
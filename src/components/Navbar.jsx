import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Home, Calendar, LogOut } from 'lucide-react';

const Navbar = ({ children }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b bg-background sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/dashboard" className="text-xl font-bold text-primary">
            Room Booking
          </Link>
          
          <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end">
            {children}
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                <Home className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Dashboard</span>
              </Button>
            </Link>
            <Link to="/my-bookings">
              <Button variant="ghost" size="sm">
                <Calendar className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">My Bookings</span>
              </Button>
            </Link>
            <span className="text-sm text-muted-foreground hidden md:inline">
              Hi, {user?.name}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

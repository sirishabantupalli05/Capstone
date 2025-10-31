import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { LogOut } from "lucide-react";

interface NavbarProps {
  user?: any;
  userRole?: string;
}

export const Navbar = ({ user, userRole }: NavbarProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to sign out. Please try again.",
      });
    } else {
      toast({
        title: "Success",
        description: "You've been logged out successfully.",
      });
      navigate("/");
    }
  };

  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-primary">
          AgriTrade
        </Link>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              {userRole === "farmer" && (
                <Button variant="ghost" asChild>
                  <Link to="/farmer/dashboard">Dashboard</Link>
                </Button>
              )}
              {userRole === "buyer" && (
                <Button variant="ghost" asChild>
                  <Link to="/buyer/dashboard">Browse Products</Link>
                </Button>
              )}
              <Button variant="outline" onClick={handleLogout} className="gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link to="/register">Register</Link>
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

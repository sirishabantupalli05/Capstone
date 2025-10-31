import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sprout, ShoppingBag, Tractor, TrendingUp, Shield, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

const Landing = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchUserRole(session.user.id);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchUserRole(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserRole = async (userId: string) => {
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .single();
    
    if (data) {
      setUserRole(data.role);
      // Redirect based on role
      if (data.role === "farmer") {
        navigate("/farmer/dashboard");
      } else if (data.role === "buyer") {
        navigate("/buyer/dashboard");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary to-background">
      <Navbar user={session?.user} userRole={userRole || undefined} />
      
      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-3xl mx-auto">
            <Sprout className="h-16 w-16 text-primary mx-auto mb-6" />
            <h1 className="text-5xl font-bold mb-6 text-foreground">
              Connecting Farmers & Buyers Directly
            </h1>
            <p className="text-xl text-muted-foreground mb-12">
              AgriTrade makes it easy for farmers to sell their crops and buyers to find fresh, quality produce directly from the source.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => navigate("/register?role=farmer")}
                className="gap-2 text-lg px-8"
              >
                <Tractor className="h-5 w-5" />
                I'm a Farmer
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/register?role=buyer")}
                className="gap-2 text-lg px-8"
              >
                <ShoppingBag className="h-5 w-5" />
                I'm a Buyer
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose AgriTrade?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Better Prices</CardTitle>
                <CardDescription>
                  Direct connection means better prices for both farmers and buyers, with no middleman fees.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Secure Platform</CardTitle>
                <CardDescription>
                  Your data and transactions are protected with enterprise-grade security measures.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Growing Community</CardTitle>
                <CardDescription>
                  Join thousands of farmers and buyers already trading on our platform successfully.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* How It Works */}
        <section className="container mx-auto px-4 py-20 bg-muted/50 rounded-lg my-12">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">For Farmers</h3>
              <ol className="space-y-4 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">1.</span>
                  Register and create your farmer profile
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">2.</span>
                  Post your products with photos and prices
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">3.</span>
                  Buyers will contact you directly for orders
                </li>
              </ol>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">For Buyers</h3>
              <ol className="space-y-4 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-bold text-primary">1.</span>
                  Register and create your buyer profile
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">2.</span>
                  Browse products from verified farmers
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-primary">3.</span>
                  Contact farmers directly to place orders
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join AgriTrade today and experience direct farm-to-market trading.
          </p>
          <Button size="lg" onClick={() => navigate("/register")} className="text-lg px-8">
            Sign Up Now
          </Button>
        </section>
      </main>

      <footer className="border-t mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 AgriTrade. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;

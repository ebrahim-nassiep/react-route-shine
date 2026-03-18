import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Users, Shield, Clock, MapPin, Building, Star } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-muted">
      <header className="relative z-10 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Uhuru Partner Portal</span>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Link to="/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/signin">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 px-6 py-16">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">Welcome to the Uhuru</h1>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8">Partner Portal</h2>
            <p className="text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">Manage your tourism products and bookings with our easy-to-use partner platform.</p>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">Connect with travellers and grow your business across Africa.</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link to="/signin">
                <Button size="lg" className="px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all">
                  <Building className="mr-2 h-5 w-5" />
                  Register as Partner
                </Button>
              </Link>
              <Link to="/signin">
                <Button variant="outline" size="lg" className="px-8 py-3 text-lg shadow-md hover:shadow-lg transition-all">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="container mx-auto mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">Why Choose Uhuru Africa?</h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">We're more than just a booking platform - we're your trusted partner in creating unforgettable African experiences.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Globe, title: "Discover Africa", desc: "Explore thousands of destinations across the African continent.", color: "text-primary" },
              { icon: Users, title: "Partner Network", desc: "Connect with local partners and tour operators across Africa.", color: "text-green-600 dark:text-green-400" },
              { icon: Shield, title: "Secure Platform", desc: "Book with confidence on our secure platform.", color: "text-purple-600 dark:text-purple-400" },
              { icon: Clock, title: "Real-time Management", desc: "Manage bookings and operations with real-time updates.", color: "text-orange-600 dark:text-orange-400" },
            ].map((item) => (
              <Card key={item.title} className="bg-card/90 border-border backdrop-blur-sm shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                    <item.icon className={`h-8 w-8 ${item.color}`} />
                  </div>
                  <CardTitle className="text-foreground">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground text-center">{item.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

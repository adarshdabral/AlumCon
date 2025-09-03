import { GraduationCap, Users, BookOpen, Star } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const mentors = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    position: "Senior Data Scientist at Google",
    batch: "Class of 2015",
    expertise: ["Machine Learning", "Python", "Career Development"],
    rating: 4.9,
    sessions: 45,
    avatar: "/api/placeholder/64/64",
    available: true
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    position: "Investment Director at Goldman Sachs",
    batch: "Class of 2012",
    expertise: ["Finance", "Investment Banking", "Leadership"],
    rating: 4.8,
    sessions: 32,
    avatar: "/api/placeholder/64/64",
    available: true
  },
  {
    id: 3,
    name: "Emily Johnson",
    position: "Marketing VP at Tesla",
    batch: "Class of 2014",
    expertise: ["Digital Marketing", "Brand Strategy", "Startups"],
    rating: 4.9,
    sessions: 28,
    avatar: "/api/placeholder/64/64",
    available: false
  }
];

const Mentorship = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Mentorship Hub</h1>
          <p className="text-muted-foreground">
            Connect with experienced alumni mentors to accelerate your career growth
          </p>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-secondary rounded-xl p-8 text-secondary-foreground shadow-large">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Ready to Level Up Your Career?</h2>
              <p className="text-secondary-foreground/90 mb-6">
                Get personalized guidance from successful alumni who've walked the path you're on. 
                Whether you're looking for career advice, industry insights, or networking opportunities, 
                our mentors are here to help.
              </p>
              <div className="flex gap-3">
                <Button className="bg-secondary-foreground text-secondary">
                  Find a Mentor
                </Button>
                <Button variant="outline" className="border-secondary-foreground text-secondary-foreground">
                  Become a Mentor
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="bg-secondary-foreground/10 rounded-lg p-6">
                <GraduationCap className="h-16 w-16 mx-auto mb-4" />
                <div className="text-center">
                  <div className="text-2xl font-bold">150+</div>
                  <div className="text-sm opacity-90">Active Mentors</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-soft">
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-3 text-primary" />
              <div className="text-2xl font-bold text-foreground">150+</div>
              <div className="text-sm text-muted-foreground">Available Mentors</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 mx-auto mb-3 text-secondary" />
              <div className="text-2xl font-bold text-foreground">2,500+</div>
              <div className="text-sm text-muted-foreground">Mentorship Sessions</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-6 text-center">
              <Star className="h-8 w-8 mx-auto mb-3 text-accent" />
              <div className="text-2xl font-bold text-foreground">4.8</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Mentors */}
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Featured Mentors</span>
              <Button variant="outline" size="sm">View All</Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="border border-border rounded-lg p-6 hover:shadow-medium transition-shadow duration-300"
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="relative">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={mentor.avatar} alt={mentor.name} />
                        <AvatarFallback>
                          {mentor.name.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      {mentor.available && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-lg text-foreground">{mentor.name}</h3>
                      <p className="text-sm text-muted-foreground">{mentor.position}</p>
                      <p className="text-xs text-primary font-medium">{mentor.batch}</p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        {mentor.rating}
                      </div>
                      <div>{mentor.sessions} sessions</div>
                    </div>

                    <div className="flex flex-wrap gap-1 justify-center">
                      {mentor.expertise.slice(0, 3).map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <Button 
                      size="sm" 
                      className="w-full"
                      disabled={!mentor.available}
                    >
                      {mentor.available ? "Request Session" : "Unavailable"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Mentorship;
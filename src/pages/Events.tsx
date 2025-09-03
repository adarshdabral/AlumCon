import { useState } from "react";
import { Calendar, Clock, MapPin, Users, Plus } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const events = [
  {
    id: 1,
    title: "Annual Alumni Gala",
    description: "Join us for an elegant evening of networking, dining, and celebrating our alumni achievements.",
    date: "March 15, 2024",
    time: "7:00 PM - 11:00 PM",
    location: "Grand Ballroom, IIT Delhi",
    attendees: 156,
    capacity: 200,
    type: "Networking",
    status: "upcoming",
    featured: true,
    image: "/api/placeholder/400/200"
  },
  {
    id: 2,
    title: "Tech Talk: AI in Finance",
    description: "Explore the latest developments in artificial intelligence and their applications in the financial sector.",
    date: "March 22, 2024",
    time: "6:30 PM - 8:30 PM",
    location: "Virtual Event",
    attendees: 89,
    capacity: 150,
    type: "Education",
    status: "upcoming",
    featured: false,
    image: "/api/placeholder/400/200"
  },
  {
    id: 3,
    title: "Regional Meetup - Bengaluru",
    description: "Connect with local alumni in the Silicon Valley of India for networking and discussions.",
    date: "March 28, 2024",
    time: "6:00 PM - 9:00 PM",
    location: "91SpringBoard, Koramangala, Bengaluru",
    attendees: 45,
    capacity: 60,
    type: "Social",
    status: "upcoming",
    featured: false,
    image: "/api/placeholder/400/200"
  }
];

const pastEvents = [
  {
    id: 4,
    title: "Career Development Workshop",
    date: "February 18, 2024",
    attendees: 78,
    type: "Education",
    status: "completed"
  },
  {
    id: 5,
    title: "Alumni Basketball Tournament",
    date: "February 10, 2024",
    attendees: 120,
    type: "Sports",
    status: "completed"
  }
];

const Events = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const EventCard = ({ event, isPast = false }: { event: any, isPast?: boolean }) => (
    <Card className={`shadow-soft hover:shadow-medium transition-shadow duration-300 ${event.featured ? 'ring-2 ring-accent' : ''}`}>
      {!isPast && (
        <div className="aspect-video bg-gradient-subtle rounded-t-lg flex items-center justify-center">
          <Calendar className="h-12 w-12 text-muted-foreground" />
        </div>
      )}
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg text-foreground">{event.title}</h3>
              {event.featured && (
                <Badge className="bg-accent text-accent-foreground">Featured</Badge>
              )}
            </div>
            {!isPast && (
              <p className="text-sm text-muted-foreground mb-4">{event.description}</p>
            )}
          </div>
          <Badge variant="secondary" className={
            event.type === 'Networking' ? 'bg-primary text-primary-foreground' :
            event.type === 'Education' ? 'bg-secondary text-secondary-foreground' :
            event.type === 'Social' ? 'bg-accent text-accent-foreground' :
            'bg-muted'
          }>
            {event.type}
          </Badge>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {event.date}
            {event.time && (
              <>
                <Clock className="h-4 w-4 ml-2" />
                {event.time}
              </>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            {event.location}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            {event.attendees} {isPast ? 'attended' : 'registered'}
            {!isPast && event.capacity && ` / ${event.capacity} capacity`}
          </div>
        </div>

        {!isPast && (
          <div className="flex gap-2">
            <Button 
              size="sm" 
              className={`flex-1 ${event.featured ? 'bg-gradient-primary' : ''}`}
            >
              Register
            </Button>
            <Button variant="outline" size="sm">
              Details
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Events</h1>
            <p className="text-muted-foreground">
              Discover and join alumni events in your area
            </p>
          </div>
          <Button className="bg-gradient-primary">
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
            <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
            <TabsTrigger value="past">Past Events</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} isPast={true} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Events;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Annual Alumni Gala",
    date: "March 15, 2024",
    time: "7:00 PM",
    location: "Grand Ballroom, University Center",
    attendees: 156,
    type: "Networking",
    featured: true,
  },
  {
    id: 2,
    title: "Tech Talk: AI in Finance",
    date: "March 22, 2024",
    time: "6:30 PM",
    location: "Virtual Event",
    attendees: 89,
    type: "Education",
    featured: false,
  },
  {
    id: 3,
    title: "Regional Meetup - San Francisco",
    date: "March 28, 2024",
    time: "6:00 PM",
    location: "WeWork Mission St",
    attendees: 45,
    type: "Social",
    featured: false,
  },
];

export const UpcomingEvents = () => {
  return (
    <Card className="shadow-soft">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold">Upcoming Events</CardTitle>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {events.map((event) => (
          <div
            key={event.id}
            className={`rounded-lg border p-4 transition-colors hover:bg-muted/50 ${
              event.featured ? "border-accent bg-accent-muted/20" : "border-border"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{event.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {event.date} at {event.time}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {event.location}
                  </div>
                </div>
              </div>
              <Badge
                variant={event.featured ? "default" : "secondary"}
                className={event.featured ? "bg-accent text-accent-foreground" : ""}
              >
                {event.type}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                {event.attendees} attending
              </div>
              <Button size="sm" variant={event.featured ? "default" : "outline"}>
                {event.featured ? "Register Now" : "Learn More"}
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
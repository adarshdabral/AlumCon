import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const activities = [
  {
    id: 1,
    user: "Priya Sharma",
    action: "joined",
    target: "Tech Meetup 2024",
    time: "2 hours ago",
    avatar: "/api/placeholder/32/32",
    type: "event",
  },
  {
    id: 2,
    user: "Rajesh Kumar",
    action: "posted",
    target: "Software Engineer position at Infosys",
    time: "4 hours ago",
    avatar: "/api/placeholder/32/32",
    type: "job",
  },
  {
    id: 3,
    user: "Anita Patel",
    action: "donated",
    target: "₹25,000 to Scholarship Fund",
    time: "1 day ago",
    avatar: "/api/placeholder/32/32",
    type: "donation",
  },
  {
    id: 4,
    user: "Arjun Singh",
    action: "became a mentor",
    target: "Computer Science Program",
    time: "2 days ago",
    avatar: "/api/placeholder/32/32",
    type: "mentorship",
  },
  {
    id: 5,
    user: "Kavya Reddy",
    action: "updated profile",
    target: "added new experience at Wipro",
    time: "3 days ago",
    avatar: "/api/placeholder/32/32",
    type: "profile",
  },
];

const typeColors = {
  event: "bg-secondary",
  job: "bg-primary",
  donation: "bg-accent text-accent-foreground",
  mentorship: "bg-secondary-light text-secondary",
  profile: "bg-muted",
};

export const RecentActivity = () => {
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={activity.avatar} alt={activity.user} />
              <AvatarFallback className="text-xs">
                {activity.user.split(" ").map((n) => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium text-foreground">
                  {activity.user}
                </p>
                <Badge
                  variant="secondary"
                  className={`text-xs ${typeColors[activity.type as keyof typeof typeColors]}`}
                >
                  {activity.type}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {activity.action} <span className="font-medium">{activity.target}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
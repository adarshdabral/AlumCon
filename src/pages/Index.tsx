import { Users, Calendar, Briefcase, Heart, TrendingUp, GraduationCap } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingEvents } from "@/components/dashboard/UpcomingEvents";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-primary rounded-xl p-8 text-primary-foreground shadow-large">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
            <p className="text-primary-foreground/90 text-lg">
              Stay connected with your alumni network. Discover new opportunities, 
              upcoming events, and ways to give back to your community.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Alumni"
            value="12,847"
            icon={Users}
            change="+2.5% from last month"
            trend="up"
            gradient="primary"
          />
          <StatsCard
            title="Upcoming Events"
            value="8"
            icon={Calendar}
            change="3 this week"
            trend="neutral"
            gradient="secondary"
          />
          <StatsCard
            title="Job Opportunities"
            value="156"
            icon={Briefcase}
            change="+12 new this week"
            trend="up"
            gradient="accent"
          />
          <StatsCard
            title="Total Donations"
            value="$47,832"
            icon={Heart}
            change="+18% this quarter"
            trend="up"
            gradient="primary"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Takes 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            <UpcomingEvents />
            
            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gradient-secondary rounded-lg p-6 text-secondary-foreground shadow-soft">
                <GraduationCap className="h-8 w-8 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Become a Mentor</h3>
                <p className="text-sm opacity-90 mb-4">
                  Share your expertise and guide current students in their career journey.
                </p>
                <button className="bg-secondary-foreground text-secondary px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  Join Program
                </button>
              </div>
              
              <div className="bg-gradient-accent rounded-lg p-6 text-accent-foreground shadow-soft">
                <TrendingUp className="h-8 w-8 mb-3" />
                <h3 className="text-lg font-semibold mb-2">Career Growth</h3>
                <p className="text-sm opacity-90 mb-4">
                  Explore new job opportunities posted by fellow alumni.
                </p>
                <button className="bg-accent-foreground text-accent px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  Browse Jobs
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Takes 1/3 width */}
          <div className="space-y-6">
            <RecentActivity />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;

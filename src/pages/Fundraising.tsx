import { Heart, Target, TrendingUp, Users, DollarSign } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const campaigns = [
  {
    id: 1,
    title: "Annual Scholarship Fund",
    description: "Support deserving students with financial aid to pursue their education",
    goal: 5000000,
    raised: 3750000,
    donors: 156,
    daysLeft: 45,
    category: "Education",
    featured: true
  },
  {
    id: 2,
    title: "New Library Construction",
    description: "Help us build a state-of-the-art library with modern study spaces",
    goal: 25000000,
    raised: 16000000,
    donors: 89,
    daysLeft: 120,
    category: "Infrastructure",
    featured: false
  },
  {
    id: 3,
    title: "Student Emergency Fund",
    description: "Provide emergency financial assistance to students in need",
    goal: 2500000,
    raised: 2100000,
    donors: 234,
    daysLeft: 30,
    category: "Emergency",
    featured: false
  }
];

const recentDonations = [
  { name: "Anonymous", amount: 50000, time: "2 hours ago" },
  { name: "Priya Sharma", amount: 25000, time: "1 day ago" },
  { name: "Rajesh Kumar", amount: 12500, time: "2 days ago" },
  { name: "Anita Patel", amount: 5000, time: "3 days ago" },
];

const Fundraising = () => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getProgressPercentage = (raised: number, goal: number) => {
    return Math.min((raised / goal) * 100, 100);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Fundraising & Contributions</h1>
          <p className="text-muted-foreground">
            Make a difference by supporting causes that matter to our community
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="shadow-soft">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-3">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-foreground">₹12.4Cr</div>
              <div className="text-sm text-muted-foreground">Total Raised</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-foreground">1,247</div>
              <div className="text-sm text-muted-foreground">Total Donors</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center mx-auto mb-3">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-foreground">15</div>
              <div className="text-sm text-muted-foreground">Active Campaigns</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mx-auto mb-3">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-foreground">89%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Campaigns */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Active Campaigns</span>
                  <Button variant="outline" size="sm">View All</Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {campaigns.map((campaign) => (
                  <div
                    key={campaign.id}
                    className={`border border-border rounded-lg p-6 ${
                      campaign.featured ? 'bg-accent-muted/20 border-accent' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{campaign.title}</h3>
                          {campaign.featured && (
                            <Badge className="bg-accent text-accent-foreground">Featured</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{campaign.description}</p>
                        <Badge variant="outline" className="mb-3">
                          {campaign.category}
                        </Badge>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">
                          {formatCurrency(campaign.raised)} raised
                        </span>
                        <span className="text-muted-foreground">
                          of {formatCurrency(campaign.goal)} goal
                        </span>
                      </div>
                      <Progress 
                        value={getProgressPercentage(campaign.raised, campaign.goal)} 
                        className="h-2"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>{campaign.donors} donors</span>
                        <span>{campaign.daysLeft} days left</span>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <Button 
                        className={`flex-1 ${campaign.featured ? 'bg-gradient-primary' : ''}`}
                      >
                        Donate Now
                      </Button>
                      <Button variant="outline">
                        Learn More
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Donations */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Recent Donations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentDonations.map((donation, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{donation.name}</p>
                      <p className="text-xs text-muted-foreground">{donation.time}</p>
                    </div>
                    <p className="font-semibold text-primary">
                      {formatCurrency(donation.amount)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="bg-gradient-primary text-primary-foreground shadow-soft">
              <CardContent className="p-6 text-center">
                <Heart className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Make an Impact</h3>
                <p className="text-sm opacity-90 mb-4">
                  Your contribution, no matter the size, makes a real difference in our community.
                </p>
                <Button className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Start Giving
                </Button>
              </CardContent>
            </Card>

            {/* Tax Information */}
            <Card className="shadow-soft">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Tax Benefits</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  All donations are tax-deductible. You'll receive a receipt for your records.
                </p>
                <Button variant="outline" size="sm" className="w-full">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Fundraising;
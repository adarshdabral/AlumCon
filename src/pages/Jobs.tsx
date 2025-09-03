import { useState } from "react";
import { Briefcase, MapPin, Clock, DollarSign, Search, Filter } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const jobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "Infosys",
    location: "Bengaluru, Karnataka",
    type: "Full-time",
    salary: "₹25L - ₹35L",
    postedBy: "Priya Sharma",
    postedDate: "2 days ago",
    description: "Join our team building next-generation cloud infrastructure...",
    skills: ["React", "Node.js", "Python", "AWS"],
    featured: true
  },
  {
    id: 2,
    title: "Product Manager - AI",
    company: "Wipro",
    location: "Hyderabad, Telangana",
    type: "Full-time",
    salary: "₹20L - ₹28L",
    postedBy: "Arjun Singh",
    postedDate: "1 week ago",
    description: "Lead product development for our AI-powered productivity tools...",
    skills: ["Product Management", "AI/ML", "Azure", "Strategy"],
    featured: false
  },
  {
    id: 3,
    title: "Marketing Manager",
    company: "Tata Motors",
    location: "Pune, Maharashtra",
    type: "Full-time",
    salary: "₹15L - ₹20L",
    postedBy: "Anita Patel",
    postedDate: "3 days ago",
    description: "Drive marketing campaigns for our electric vehicle products...",
    skills: ["Digital Marketing", "Analytics", "Campaign Management"],
    featured: false
  },
  {
    id: 4,
    title: "Data Science Intern",
    company: "Flipkart",
    location: "Bengaluru, Karnataka",
    type: "Internship",
    salary: "₹50k/month",
    postedBy: "Rohit Agarwal",
    postedDate: "5 days ago",
    description: "Summer internship working on recommendation algorithms...",
    skills: ["Python", "Machine Learning", "Statistics", "SQL"],
    featured: false
  }
];

const Jobs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Job & Internship Board</h1>
            <p className="text-muted-foreground">
              Discover opportunities shared by fellow alumni
            </p>
          </div>
          <Button className="bg-gradient-primary">
            Post a Job
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by title, company, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-3">
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Job Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="internship">Internship</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="bengaluru">Bengaluru</SelectItem>
                    <SelectItem value="mumbai">Mumbai</SelectItem>
                    <SelectItem value="delhi">Delhi</SelectItem>
                    <SelectItem value="pune">Pune</SelectItem>
                    <SelectItem value="hyderabad">Hyderabad</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Job Listings */}
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card 
              key={job.id} 
              className={`shadow-soft hover:shadow-medium transition-shadow duration-300 ${
                job.featured ? 'ring-2 ring-accent' : ''
              }`}
            >
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <Briefcase className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
                          {job.featured && (
                            <Badge className="bg-accent text-accent-foreground">Featured</Badge>
                          )}
                        </div>
                        <p className="text-primary font-medium">{job.company}</p>
                        <p className="text-sm text-muted-foreground mt-1">{job.description}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salary}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {job.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="text-xs text-muted-foreground">
                      Posted by <span className="font-medium text-primary">{job.postedBy}</span> • {job.postedDate}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 lg:w-auto w-full">
                    <Button className="bg-gradient-primary">
                      Apply Now
                    </Button>
                    <Button variant="outline" size="sm">
                      Save Job
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline">Load More Jobs</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Jobs;
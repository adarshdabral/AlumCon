import { useState } from "react";
import { Search, Filter, MapPin, Briefcase, GraduationCap } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const alumni = [
  {
    id: 1,
    name: "Priya Sharma",
    batch: "Class of 2018",
    course: "Computer Science",
    company: "Infosys",
    position: "Senior Software Engineer",
    location: "Bengaluru, Karnataka",
    avatar: "/api/placeholder/48/48",
    skills: ["React", "Python", "Machine Learning"],
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    batch: "Class of 2019",
    course: "Business Administration",
    company: "HDFC Bank",
    position: "Investment Analyst",
    location: "Mumbai, Maharashtra",
    avatar: "/api/placeholder/48/48",
    skills: ["Finance", "Analytics", "Strategy"],
  },
  {
    id: 3,
    name: "Anita Patel",
    batch: "Class of 2017",
    course: "Marketing",
    company: "Tata Motors",
    position: "Marketing Director",
    location: "Pune, Maharashtra",
    avatar: "/api/placeholder/48/48",
    skills: ["Digital Marketing", "Brand Strategy", "Growth"],
  },
  {
    id: 4,
    name: "Arjun Singh",
    batch: "Class of 2020",
    course: "Computer Science",
    company: "Wipro",
    position: "Product Manager",
    location: "Hyderabad, Telangana",
    avatar: "/api/placeholder/48/48",
    skills: ["Product Management", "Cloud Computing", "AI"],
  },
];

const Directory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Alumni Directory</h1>
          <p className="text-muted-foreground">
            Connect with fellow alumni from your institution
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by name, company, or position..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-3">
                <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Batch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2020">Class of 2020</SelectItem>
                    <SelectItem value="2019">Class of 2019</SelectItem>
                    <SelectItem value="2018">Class of 2018</SelectItem>
                    <SelectItem value="2017">Class of 2017</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cs">Computer Science</SelectItem>
                    <SelectItem value="business">Business Admin</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                  </SelectContent>
                </Select>
                
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Alumni Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alumni.map((person) => (
            <Card key={person.id} className="shadow-soft hover:shadow-medium transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={person.avatar} alt={person.name} />
                    <AvatarFallback className="text-lg">
                      {person.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg text-foreground">{person.name}</h3>
                    <p className="text-sm text-primary font-medium">{person.batch}</p>
                    <Badge variant="secondary" className="text-xs">
                      {person.course}
                    </Badge>
                  </div>

                  <div className="space-y-2 w-full">
                    <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                      <Briefcase className="h-4 w-4" />
                      <span className="font-medium">{person.position}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">{person.company}</div>
                    <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {person.location}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 justify-center">
                    {person.skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="text-xs bg-primary-lighter text-primary"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 w-full">
                    <Button variant="outline" size="sm" className="flex-1">
                      Connect
                    </Button>
                    <Button size="sm" className="flex-1 bg-gradient-primary">
                      Message
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Directory;
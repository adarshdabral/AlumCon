import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Users,
  Calendar,
  Briefcase,
  Heart,
  MessageSquare,
  Home,
  GraduationCap,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Alumni Directory", href: "/directory", icon: Users },
  { name: "Events", href: "/events", icon: Calendar },
  { name: "Mentorship", href: "/mentorship", icon: GraduationCap },
  { name: "Job Board", href: "/jobs", icon: Briefcase },
  { name: "Fundraising", href: "/fundraising", icon: Heart },
  { name: "Messages", href: "/messages", icon: MessageSquare },
];

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 w-64 h-full bg-card border-r border-border shadow-medium transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-primary">AlumConnect</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => onClose()}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )
                }
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <div className="bg-gradient-subtle rounded-lg p-4">
              <h3 className="text-sm font-semibold text-foreground mb-1">
                Stay Connected
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Join our growing alumni network
              </p>
              <Button size="sm" className="w-full bg-gradient-primary">
                Invite Alumni
              </Button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
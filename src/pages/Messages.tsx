import { useState } from "react";
import { Send, Search, MoreHorizontal, Phone, Video } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const conversations = [
  {
    id: 1,
    name: "Sarah Chen",
    lastMessage: "Thanks for the mentorship session! Really helpful insights about transitioning to tech.",
    timestamp: "2 min ago",
    avatar: "/api/placeholder/40/40",
    unread: 2,
    online: true
  },
  {
    id: 2,
    name: "Alumni Network",
    lastMessage: "New job posting: Senior Developer at Google",
    timestamp: "1 hour ago",
    avatar: "/api/placeholder/40/40",
    unread: 0,
    online: false,
    isGroup: true
  },
  {
    id: 3,
    name: "Michael Rodriguez",
    lastMessage: "Would love to connect over coffee next week",
    timestamp: "3 hours ago",
    avatar: "/api/placeholder/40/40",
    unread: 1,
    online: true
  },
  {
    id: 4,
    name: "Event Organizers",
    lastMessage: "Reminder: Alumni Gala is this Friday",
    timestamp: "1 day ago",
    avatar: "/api/placeholder/40/40",
    unread: 0,
    online: false,
    isGroup: true
  }
];

const messages = [
  {
    id: 1,
    senderId: 1,
    senderName: "Sarah Chen",
    content: "Hi! I wanted to follow up on our conversation about career transitions.",
    timestamp: "10:30 AM",
    isOwn: false
  },
  {
    id: 2,
    senderId: 0,
    senderName: "You",
    content: "Of course! I'm happy to share more insights. What specific areas would you like to discuss?",
    timestamp: "10:32 AM",
    isOwn: true
  },
  {
    id: 3,
    senderId: 1,
    senderName: "Sarah Chen",
    content: "I'm particularly interested in making the transition from academia to industry. What were the biggest challenges you faced?",
    timestamp: "10:35 AM",
    isOwn: false
  },
  {
    id: 4,
    senderId: 0,
    senderName: "You",
    content: "Great question! The biggest challenge was adapting to the faster pace and more collaborative environment. In academia, projects can span years, but in industry, you often need to deliver results in weeks or months.",
    timestamp: "10:40 AM",
    isOwn: true
  }
];

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Here you would typically send the message to your backend
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-180px)]">
        <Card className="h-full shadow-soft">
          <div className="flex h-full">
            {/* Conversations List */}
            <div className="w-1/3 border-r border-border flex flex-col">
              <div className="p-4 border-b border-border">
                <h2 className="text-lg font-semibold text-foreground mb-4">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input placeholder="Search conversations..." className="pl-10" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`p-4 border-b border-border cursor-pointer hover:bg-muted/50 transition-colors ${
                      selectedConversation.id === conversation.id ? 'bg-muted' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={conversation.avatar} alt={conversation.name} />
                          <AvatarFallback>
                            {conversation.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        {conversation.online && !conversation.isGroup && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-foreground truncate">
                            {conversation.name}
                          </h3>
                          <span className="text-xs text-muted-foreground">
                            {conversation.timestamp}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground truncate">
                            {conversation.lastMessage}
                          </p>
                          {conversation.unread > 0 && (
                            <Badge className="bg-primary text-primary-foreground ml-2">
                              {conversation.unread}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.name} />
                    <AvatarFallback>
                      {selectedConversation.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-medium text-foreground">{selectedConversation.name}</h3>
                    {selectedConversation.online && !selectedConversation.isGroup && (
                      <p className="text-xs text-green-600">Online</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] p-3 rounded-lg ${
                        message.isOwn
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p className={`text-xs mt-1 ${
                        message.isOwn ? 'text-primary-foreground/70' : 'text-muted-foreground'
                      }`}>
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button onClick={handleSendMessage} className="bg-gradient-primary">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Messages;
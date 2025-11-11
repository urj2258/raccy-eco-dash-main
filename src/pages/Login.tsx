import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Recycle, Mail, Lock, Leaf } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-eco flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Leaf className="absolute top-20 left-10 w-16 h-16 text-white/10 animate-pulse" style={{ animationDelay: '0s' }} />
        <Leaf className="absolute top-40 right-20 w-12 h-12 text-white/10 animate-pulse" style={{ animationDelay: '1s' }} />
        <Recycle className="absolute bottom-20 left-1/4 w-20 h-20 text-white/10 animate-pulse" style={{ animationDelay: '2s' }} />
        <Leaf className="absolute bottom-32 right-1/3 w-14 h-14 text-white/10 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <Card className="w-full max-w-md p-10 shadow-hover relative backdrop-blur-sm bg-card/95 border-0">
        <div className="flex flex-col items-center mb-10">
          <div className="w-20 h-20 rounded-3xl bg-gradient-eco flex items-center justify-center mb-6 shadow-glow glow-effect">
            <Recycle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-eco bg-clip-text text-transparent">RACCY</h1>
          <p className="text-muted-foreground font-medium">Admin Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="admin@raccy.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-11 h-12 border-2 focus:border-primary"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-semibold">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-11 h-12 border-2 focus:border-primary"
                required
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 bg-gradient-eco hover:opacity-90 text-white font-semibold text-base shadow-md glow-effect"
          >
            Sign In
          </Button>
        </form>

        <div className="text-center mt-6">
          <a href="#" className="text-sm text-primary hover:text-primary-glow font-medium transition-colors">
            Forgot Password?
          </a>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8 flex items-center justify-center gap-2">
          <Leaf className="w-4 h-4 text-primary" />
          Eco-friendly waste management platform
        </p>
      </Card>
    </div>
  );
};

export default Login;

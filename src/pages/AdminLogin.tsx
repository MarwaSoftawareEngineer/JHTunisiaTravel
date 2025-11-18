import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../integrations/supabase/client";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useToast } from "../hooks/use-toast";
import { Header } from "../components/Header";
import { User, Session } from '@supabase/supabase-js';
import { Shield, Lock, Mail } from "lucide-react";
import adminBg from "../assets/admin-login-bg.jpg";
import logo from '../assets/logo.png';


const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const navigate = useNavigate();
    const { toast } = useToast();

    useEffect(() => {
        // Set up auth state listener FIRST
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, session) => {
                setSession(session);
                setUser(session?.user ?? null);
            }
        );

        // THEN check for existing session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);

            // If already logged in, check admin status
            if (session?.user) {
                checkAdminAndRedirect(session.user.id);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    const checkAdminAndRedirect = async (userId: string) => {
        const { data: roles } = await supabase
            .from("user_roles")
            .select("role")
            .eq("user_id", userId)
            .eq("role", "admin")
            .maybeSingle();

        if (roles) {
            navigate("/admin");
        } else {
            toast({
                title: "Access Denied",
                description: "You don't have admin privileges",
                variant: "destructive",
            });
            await supabase.auth.signOut();
        }
    };

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                if (error.message.includes("Invalid login credentials")) {
                    toast({
                        title: "Login failed",
                        description: "Invalid email or password. Please try again.",
                        variant: "destructive",
                    });
                } else {
                    toast({
                        title: "Login failed",
                        description: error.message,
                        variant: "destructive",
                    });
                }
            } else if (data.user) {
                // Check if user has admin role
                await checkAdminAndRedirect(data.user.id);
            }
        } catch (error: any) {
            toast({
                title: "Error",
                description: error.message || "An unexpected error occurred",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="flex min-h-[calc(100vh-80px)]">
                {/* Left side - Image */}
                <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-accent/80 z-10" />
                    <img
                        src={adminBg}
                        alt="Admin Background"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                </div>

                {/* Right side - Form */}
                <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
                    <div className="w-full max-w-md space-y-8">


                        <Card className="border-border/50 shadow-lg">
                            <CardHeader className="space-y-1 pb-4">
                                <div className="text-center lg:hidden mb-8">
                                    <div className="inline-flex p-3 bg-primary/10 rounded-full mb-4">
                                        <Shield className="h-10 w-10 text-primary" />
                                    </div>
                                    <div className="relative z-20 flex flex-col justify-center items-center text-black p-12">
                                        <div className="mb-8 p-4 bg-white/10 backdrop-blur-sm rounded-full">
                                            <Shield className="h-16 w-16" />
                                        </div>
                                        <h2 className="text-4xl font-bold mb-4 text-center">Admin Portal</h2>
                                        <p className="text-lg text-center text-black/90 max-w-md">
                                            Manage tours, bookings, and deliver exceptional experiences to travelers
                                        </p>
                                    </div>
                                    <h1 className="text-3xl font-bold text-primary">Admin Portal</h1>
                                </div>
                                <div className="relative bg-gradient-to-br from-primary to-primary/80 p-8 text-center overflow-hidden">
                                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
                                    <div className="relative z-10">
                                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-card/20 backdrop-blur-sm mb-4 border-2 border-white/30">
                                            <img src={logo} alt="JH.Tunisia Travel" className="h-16 w-16 object-contain" />
                                        </div>
                                        <h1 className="text-3xl font-playfair font-bold text-card mb-2">Welcome</h1>
                                        <p className="text-card/90 text-sm">to Admin Panel</p>
                                    </div>
                                </div>
                                <CardDescription className="text-center">
                                    Enter your credentials to access the dashboard
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <form onSubmit={handleSignIn} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-sm font-medium">
                                            Email Address
                                        </Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="admin@example.com"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                                disabled={isLoading}
                                                className="pl-10 h-11"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password" className="text-sm font-medium">
                                            Password
                                        </Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                type="password"
                                                placeholder="••••••••"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                                disabled={isLoading}
                                                className="pl-10 h-11"
                                            />
                                        </div>
                                    </div>
                                    <Button
                                        type="submit"
                                        className="w-full h-11 text-base font-semibold shadow-md hover:shadow-lg transition-all"
                                        disabled={isLoading}
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center gap-2">
                                                <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                                Signing in...
                                            </span>
                                        ) : (
                                            "Sign In to Dashboard"
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default AdminLogin;

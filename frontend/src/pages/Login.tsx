import { useState } from 'react';
import { useDispatch } from 'react-redux'

import {
    Eye,
    EyeOff,
    Lock,
    Mail,
    ShieldCheck,
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import api from '@/api/axios';
import { login } from '@/slices/auth.slice';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        setError("");
        setIsLoading(true);

        // Auth logic is here
        try {

            const response = await api.post('/auth/login', {
                email,
                password
            })

            const data = response.data

            const loggedInUser = data.user

            dispatch(
                login({
                    user: loggedInUser,
                    token: data.token
                })

            );

            navigate('/')

        } catch (err: any) {

            if (err) {
                setError(
                    err.response?.data?.message
                    || "Invalid email or password"
                )
            } else {
                setError("Something went wrong. Please try again later")
            }

        } finally {
            setIsLoading(false);
        }

        console.log({ email, password });

        setTimeout(() => setIsLoading(false), 1500);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-900">
            <Card className="w-full max-w-md shadow-lg">
                <CardHeader className="space-y-2 text-center mb-2">
                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
                        <ShieldCheck className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        MediCare Portal
                    </CardTitle>
                    <CardDescription className="text-slate-500 dark:text-slate-400">
                        Provide your details to sign into your account
                    </CardDescription>

                    {error && (
                        <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-600">
                            {error}
                        </div>
                    )}

                </CardHeader>


                <form onSubmit={handleSubmit}>
                    <CardContent className="grid gap-5 mb-6">


                        {/* Email Input Field */}
                        <div className="grid gap-2">
                            <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@gmail.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10"
                                />
                            </div>
                        </div>

                        {/* Password Input Field */}
                        <div className="grid gap-2">
                            <Label htmlFor="password" className="text-slate-700 dark:text-slate-300">Password</Label>

                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                    </CardContent>

                    {/* Action Trigger Buttons */}
                    <CardFooter className="flex flex-col gap-3 mb-2">
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                            {isLoading ? "Signing in..." : "Sign In"}
                        </Button>
                        <div className="text-center text-sm text-slate-500 dark:text-slate-400 mt-2">
                            First time logging in? Guard your account by updating your password immediately to maximize your security.
                        </div>
                        <div className="text-center text-sm text-slate-500 dark:text-slate-400 mt-2">
                            New to HMS application? <Link to='/signup' className='text-blue-500'>Create Account</Link>
                        </div>

                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}

export default Login;
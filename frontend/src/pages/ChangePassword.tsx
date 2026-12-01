import { useState } from 'react';
import {
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  Check,
  X,
  ArrowLeft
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
import { useSelector } from 'react-redux';
import api from '@/api/axios';
import { useNavigate } from 'react-router-dom';

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const token = useSelector(
    (state : any) => state.auth.token
  )

  const navigate = useNavigate();

  // Concrete evaluation metrics for a strong password
  const requirements = [
    { id: 'length', text: 'At least 8 characters long', test: (p: string) => p.length >= 8 },
    { id: 'number', text: 'Contains a number', test: (p: string) => /\d/.test(p) },
    { id: 'special', text: 'Contains a special character (@, \(, !, etc.)', test: (p: string) => /[@\)!%*?&]/.test(p) },
  ];

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    // Block submission if any explicit policy rules fail
    const allValid = requirements.every(req => req.test(newPassword));
    if (!allValid) {
      alert("Please ensure your new password meets all security criteria.");
      return;
    }

    setError('');
    setSuccess('');

    if (!token) {
      setError("Your session has been expired. Please login again")
    }

    if (oldPassword === newPassword) {
      setError("Ola Password and new Password must be different")
    }

    setIsLoading(true);

    try {

      const response = await api.put('/auth/change-password',{
        oldPassword,
        newPassword
      },{
        headers : {
          "Authorization" : `Bearer ${token}`
        }
      })


      setSuccess("Password changed successfully.")

      setOldPassword('');
      setNewPassword('');

      setTimeout(() => {
        navigate('/')
      },1200)

    } catch (err : any) {

      if (err) {
        setError(err.response?.data?.message )
      } else {
        setError("Something went wrong while changing password. Please try again later")
      }

    } finally {
      setIsLoading(false);
    }

    // Backend API execution logic goes here
    console.log({ oldPassword, newPassword });

    setTimeout(() => {
      setIsLoading(false);
      alert("Password updated securely!");
    }, 1500);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-900">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1 relative">
          <button
            type="button"
            className="absolute left-4 top-6 flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
            <KeyRound className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-center">
            Update Password
          </CardTitle>
          <CardDescription className="text-slate-500 dark:text-slate-400 text-center">
            Ensure your account stays secure with a unique password.
          </CardDescription>
          {error && (
            <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-600">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-5 rounded-md border border-green-200 bg-green-50 px-3 py-2.5 text-[13px] text-green-600">
              {success}
            </div>
          )}
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="grid gap-4">

            {/* Current Password Field */}
            <div className="grid gap-2 mb-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <div className="relative">
                <Input
                  id="oldPassword"
                  type={showCurrent ? "text" : "password"}
                  required
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* New Password Field */}
            <div className="grid gap-2">
              <Label htmlFor="newPassword">New Password</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  type={showNew ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Visual Security Checklist */}
            <div className="mt-2 rounded-lg bg-slate-100 p-3 text-xs dark:bg-slate-800/50">
              <span className="font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600" /> Security Standards:
              </span>
              <ul className="space-y-1.5">
                {requirements.map((req) => {
                  const isValid = req.test(newPassword);
                  return (
                    <li key={req.id} className={`flex items-center gap-2 ${isValid ? 'text-green-600 dark:text-green-400' : 'text-slate-500'}`}>
                      {isValid ? <Check className="h-3.5 w-3.5 shrink-0" /> : <X className="h-3.5 w-3.5 shrink-0 opacity-40" />}
                      <span>{req.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

          </CardContent>

          <CardFooter>
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white mt-4"
              disabled={isLoading || !requirements.every(req => req.test(newPassword))}
            >
              {isLoading ? "Saving changes..." : "Save Password"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

export default ChangePassword;
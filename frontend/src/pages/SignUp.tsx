import { useState } from 'react';
import { useDispatch } from 'react-redux'

import {
    Eye,
    EyeOff,
    Hourglass,
    Layers,
    Locate,
    Lock,
    Mail,
    Map,
    ShieldCheck,
    User,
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

import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectGroup,
    SelectContent,
    SelectLabel,
    SelectItem
} from '@/components/ui/select';

import { Link, useNavigate } from 'react-router-dom';
import { createPatient } from '@/slices/patient.slice';
import { AppDispatch } from '@/store/store';

const SignUp = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [age, setAge] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [gender, setGender] = useState('Male');
    const [area, setArea] = useState("");
    const [district, setDistrict] = useState("");
    const [state, setState] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const items = [
        { label: "Male", value: "Male" },
        { label: "Female", value: "Female" },
        { label: "Others", value: "Others" }
    ]

    const handleSave = async (e : any) => {
        
        e.preventDefault()

        const patientData = {
            name,
            email,
            password,
            age,
            phoneNumber,
            gender,
            area,
            district,
            state
        }

        try {

            await dispatch(
                createPatient(patientData)
            ).unwrap()

            alert("Account created successfully")

            navigate('/');

        } catch (err : any) {
            setError(err?.message || "User already exists. Please login")
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-900">
            <Card className="w-full max-w-lg shadow-lg m-5">
                <CardHeader className="space-y-2 text-center mb-2">
                    <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200">
                        <ShieldCheck className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                        MediCare Portal
                    </CardTitle>
                    <CardDescription className="text-slate-500 dark:text-slate-400">
                        Provide your details to create your account
                    </CardDescription>

                    {error && (
                        <div className="mb-5 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-[13px] text-red-600">
                            {error}
                        </div>
                    )}

                </CardHeader>


                <form onSubmit={handleSave}>
                    <CardContent className="grid gap-5 mb-6">


                        {/* Name and Email Input Field */}
                        <div className="flex gap-3">

                            <div className='grid gap-2'>
                                <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">Name</Label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Ex: Arun"
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full pl-10"
                                    />
                                </div>
                            </div>

                            <div className='grid gap-2'>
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

                        {/* Age and Gender feilds */}
                        <div className="flex gap-2">

                            <div className='grid gap-2'>
                                <Label htmlFor="age" className="text-slate-700 dark:text-slate-300 w-full">Age</Label>
                                <div className="relative">
                                    <Hourglass className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="age"
                                        type="number"
                                        required
                                        value={age}
                                        placeholder='0'
                                        onChange={(e) => setAge(e.target.value)}
                                        className="w-full pl-10"
                                    />
                                </div>
                            </div>

                            <div className='grid gap-2'>
                                <Label htmlFor="phoneNumber" className="text-slate-700 dark:text-slate-300">Mobile</Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="phoneNumber"
                                        type="text"
                                        placeholder="Ex: 9100103251"
                                        required
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        className="w-full pl-10"
                                    />
                                </div>
                            </div>

                            <div className='grid gap-2'>
                                <Label htmlFor="specialization">Specialization</Label>
                                <Select items={items}
                                    id="gender"
                                    value={gender}
                                    onValueChange={(value: any) => setGender(value)}
                                >
                                    <SelectTrigger className="w-full max-w-80">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Gender</SelectLabel>
                                            {items.map((item) => (
                                                <SelectItem key={item.value} value={item.value}>
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>

                        </div>

                        {/* Area Input feild */}
                        <div className="grid gap-2">
                            <Label htmlFor="area" className="text-slate-700 dark:text-slate-300">Address</Label>

                            <div className="relative">
                                <Locate className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                <Input
                                    id="area"
                                    type={"text"}
                                    required
                                    value={area}
                                    onChange={(e) => setArea(e.target.value)}
                                    className="w-full pl-10 pr-10"
                                />
                            </div>
                        </div>

                        {/*District and State Input fields */}
                        <div className="flex gap-3">

                            <div className='grid gap-2'>
                                <Label htmlFor="district" className="text-slate-700 dark:text-slate-300">District</Label>
                                <div className="relative">
                                    <Layers className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="district"
                                        type="text"
                                        placeholder="Ex: Guntur"
                                        required
                                        value={district}
                                        onChange={(e) => setDistrict(e.target.value)}
                                        className="w-full pl-10"
                                    />
                                </div>
                            </div>

                            <div className='grid gap-2'>
                                <Label htmlFor="state" className="text-slate-700 dark:text-slate-300">State</Label>
                                <div className="relative">
                                    <Map className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                                    <Input
                                        id="state"
                                        type="state"
                                        placeholder="Ex: Telangana"
                                        required
                                        value={state}
                                        onChange={(e) => setState(e.target.value)}
                                        className="w-full pl-10"
                                    />
                                </div>
                            </div>

                        </div>

                    </CardContent>

                    {/* Action Trigger Buttons */}
                    <CardFooter className="flex flex-col gap-3 mb-2">
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={isLoading}>
                            {isLoading ? "Creating Account..." : "Create Account"}
                        </Button>
                        <div className="text-center text-sm text-slate-500 dark:text-slate-400 mt-2">
                            Already have an Account? <Link to='/login' className='text-blue-500'>Login</Link>
                        </div>

                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}

export default SignUp;
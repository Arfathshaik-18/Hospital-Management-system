import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import {
    Card,
    CardHeader,
    CardDescription,
    CardTitle,
    CardContent
} from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { useDispatch } from "react-redux"
import { AppDispatch } from "@/store/store"
import { useState } from "react"
import { createDoctor } from "@/slices/doctor.slice"

const AddDoctor = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [experiance, setExperiance] = useState("");
    const [mobile, setMobile] = useState("");
    const [startDay, setStartDay] = useState("Monday");
    const [endDay, setEndDay] = useState("Friday");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const [error, setError] = useState("");

    const items = [
        { label: "All Specialaizations", value: null },
        { label: "Cardiologist", value: "Cardiologist" },
        { label: "Dhermatologist", value: "Dhermatologist" },
        { label: "Neurologist", value: "Neurologist" },
        { label: "Surgeon", value: "Surgeon" },
        { label: "Dentist", value: "Dentist" },
        { label: "Psychiatrist", value: "Psychiatrist" },
        { label: "Oncologist", value: "Oncologist" },
        { label: "Pulmonologist", value: "Pulmonologist" },
        { label: "Hepatologist", value: "Hepatologist" },
        { label: "Gynacologist", value: "Gynacologist" },
    ]

    const days = [
        { label: "Sunday", value: "Sunday" },
        { label: "Monday", value: "Monday" },
        { label: "Tuesday", value: "Tuesday" },
        { label: "Wednesday", value: "Wednesday" },
        { label: "Thursday", value: "Thursday" },
        { label: "Friday", value: "Friday" },
        { label: "Saturday", value: "Saturday" }
    ]


    const handleSave = async (e: any) => {

        e.preventDefault();

        const doctorData = {
            name,
            email,
            password,
            specialization,
            experiance,
            mobile,
            startDay,
            endDay,
            startTime,
            endTime
        }

        try {

            await dispatch(
                createDoctor(doctorData)
            ).unwrap()

            alert("Doctor created successfully.")

            setTimeout(() => {
                navigate('/admin/doctors')
            }, 500)

        } catch (err: any) {
            setError(err?.message || "Doctor already exists");
        }

    }

    const handleClear = (e: any) => {
        e.preventDefault()

        if (window.confirm("Are you sure you want to reset changes")) {
            setEmail(""),
                setName(""),
                setPassword(""),
                setSpecialization("All Specialaizations"),
                setExperiance(""),
                setMobile("")
        }
    }

    return (
        <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

            <div className="ml-45 flex gap-2">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => navigate('/admin/doctors')}
                >
                    <ArrowLeft width={25} height={25} />
                </Button>
                <h1 className="text-2xl font-bold">
                    Add New Doctor
                </h1>
            </div>

            <Card className="ml-45 mt-5 w-[67%]">


                <CardHeader>
                    <CardTitle className="text-2xl">Doctor Information</CardTitle>
                    <CardDescription className="text-md">Provide doctor information in this form</CardDescription>
                </CardHeader>

                <Separator />

                <CardContent>

                    <form className="space-y-8" onSubmit={handleSave}>

                        {error && <div className="bg-rose-50 text-rose-600 text-center p-2">{error}</div>}

                        <div>

                            <h2 className="mb-4 text-lg font-medium text-slate-900">
                                Personal Information
                            </h2>

                            <div className="flex gap-8">

                                <Field>
                                    <FieldLabel htmlFor="name">Name</FieldLabel>
                                    <Input
                                        id="name"
                                        value={name}
                                        type="text"
                                        placeholder="John Doe"
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="email">Email</FieldLabel>
                                    <Input
                                        id="email"
                                        type="text"
                                        placeholder="example@gmail.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </Field>

                            </div>

                            <div className="mt-7">

                                <Field>
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </Field>

                            </div>

                            <div className="mt-7 flex gap-4 mb-7">

                                <Field>
                                    <FieldLabel htmlFor="specialization">Specialization</FieldLabel>
                                    <Select
                                        items={items}
                                        id="specialization"
                                        value={specialization}
                                        onValueChange={(value: any) => setSpecialization(value)}
                                        required
                                    >
                                        <SelectTrigger className="w-full max-w-80">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Specialization</SelectLabel>
                                                {items.map((item) => (
                                                    <SelectItem key={item.value} value={item.value}>
                                                        {item.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="experiance">Experiance</FieldLabel>
                                    <Input
                                        id="experiance"
                                        type="number"
                                        value={experiance}
                                        placeholder="0"
                                        onChange={(e) => setExperiance(e.target.value)}
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="mobile">Mobile</FieldLabel>
                                    <Input
                                        id="mobile"
                                        type="text"
                                        value={mobile}
                                        placeholder="7799790000"
                                        onChange={(e) => setMobile(e.target.value)}
                                        required
                                    />
                                </Field>



                            </div>

                            <Separator />

                            <h2 className="mt-4 mb-2 text-lg font-medium text-slate-900">
                                Availability Details
                            </h2>

                            <div className="mt-7 flex gap-4 mb-7">

                                <Field>
                                    <FieldLabel htmlFor="startDay">Start Day</FieldLabel>
                                    <Select
                                        items={days}
                                        id="startDay"
                                        value={startDay}
                                        onValueChange={(value: any) => setStartDay(value)}
                                        required
                                    >
                                        <SelectTrigger className="w-full max-w-80">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>startDay</SelectLabel>
                                                {days.map((day) => (
                                                    <SelectItem key={day.value} value={day.value}>
                                                        {day.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="endDay">End Day</FieldLabel>
                                    <Select
                                        items={days}
                                        id="endDay"
                                        value={endDay}
                                        onValueChange={(value: any) => setEndDay(value)}
                                        required
                                    >
                                        <SelectTrigger className="w-full max-w-80">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>endDay</SelectLabel>
                                                {days
                                                .filter((day) => day.value !== startDay)
                                                .map((day) => (
                                                    <SelectItem key={day.value} value={day.value}>
                                                        {day.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </Field>

                            </div>

                            <div className="mt-7 flex gap-7 mb-7">

                                <Field>
                                    <FieldLabel htmlFor="startTime">Start Time</FieldLabel>
                                    <Input
                                        id="startTime"
                                        type="time"
                                        value={startTime}
                                        placeholder="06:00:00"
                                        onChange={(e) => setStartTime(e.target.value)}
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="endTime">End Time</FieldLabel>
                                    <Input
                                        id="endTime"
                                        type="time"
                                        value={endTime}
                                        placeholder="15:00:00"
                                        onChange={(e) => setEndTime(e.target.value)}
                                        required
                                    />
                                </Field>

                            </div>

                            <div className="flex flex-row gap-4 justify-end w-full mt-7">

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleClear}
                                >
                                    Clear
                                </Button>

                                <Button type="submit">
                                    Save
                                </Button>

                            </div>

                        </div>
                    </form>


                </CardContent>

            </Card>

        </div>
    )
}

export default AddDoctor
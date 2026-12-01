import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"
import {
    Card,
    CardHeader,
    CardDescription,
    CardTitle,
    CardContent,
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
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { getDoctor, updateDoctorProfile } from "@/slices/doctor.slice"

const UpdateDoctorProfile = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>()

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    const  id  = user?.id

    const doctor = useSelector(
        (state: RootState) => state.doctor.doctor
    )

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [experiance, setExperiance] = useState("");
    const [mobile, setMobile] = useState("");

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

    useEffect(() => {

        const findDoctor = async () => {

            if (!id) {
                return;
            }

            try {
                dispatch(getDoctor(Number(id)))
            } catch (err) {
                console.error("Failed to update Docotor", err);
            }

        }

        findDoctor();

    }, [id, dispatch])

    useEffect(() => {

        if (doctor) {
            setName(doctor.name || "");
            setEmail(doctor.email || "");
            setSpecialization(doctor.specialization || "All Specializations");
            setExperiance(doctor.experiance || "");
            setMobile(doctor.mobile || "");
        }

    }, [doctor])

    const handleUpdate = async (e: any) => {

        e.preventDefault();

        if (!id || !doctor) {
            return;
        }

        const doctorData = {
            name,
            email,
            specialization,
            experiance,
            mobile
        }

        try {
            await dispatch(updateDoctorProfile(
                {
                    id: Number(id),
                    doctorData
                })).unwrap()

            alert("Technician data updated successfully")

            setTimeout(() => {
                navigate(`/login`)
            }, 300)

        } catch (err: any) {
            setError(err?.message || "Doctor already exists");
        }

    }

    const handleCancel = (e: any) => {
        e.preventDefault()

        if (window.confirm("Are you sure you want to reset the changes?")) {
            navigate(`/doctor/${id}`)
        }
    }

    return (
        <div className="bg-slate-50 pt-27 px-7 pb-10 w-full min-h-screen">

            <div className="ml-45 flex gap-2">
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft width={25} height={25} />
                </Button>
                <h1 className="text-2xl font-bold">
                    Update existing Doctor
                </h1>
            </div>

            <Card className="ml-45 mt-5 w-[67%]">

                <CardHeader>
                    <CardTitle className="text-2xl">Doctor Information</CardTitle>
                    <CardDescription className="text-md">Provide doctor information in this form</CardDescription>
                </CardHeader>

                <Separator />

                <CardContent>

                    <form className="space-y-8" onSubmit={handleUpdate}>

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
                                        type="text"
                                        value={name}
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

                            <div className="mt-7 flex gap-4 mb-7">

                                <Field>
                                    <FieldLabel htmlFor="specialization">Specialization</FieldLabel>
                                    <Select items={items}
                                        id="specialization"
                                        value={specialization}
                                        onValueChange={(value: any) => setSpecialization(value)}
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
                                        placeholder="9100103251"
                                        onChange={(e) => setMobile(e.target.value)}
                                        required
                                    />
                                </Field>

                            </div>

                            <Separator />

                            <div className="flex flex-row gap-4 justify-end mt-7 w-full">

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleCancel}
                                >
                                    Cancel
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

export default UpdateDoctorProfile
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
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
import { getPatient, updateProfile } from "@/slices/patient.slice"

const UpdatePatientProfile = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>()

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    const id = user.id

    const patient = useSelector(
        (state: RootState) => state.patient.patient
    )

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("Male");
    const [area, setArea] = useState('');
    const [district, setDistrict] = useState('');
    const [state, setState] = useState('');
    const [error, setError] = useState("");

    const items = [
        { label: "Male", value: "Male" },
        { label: "Female", value: "Female" },
        { label: "Others", value: "Others" },
    ]

    useEffect(() => {

        const findPatient = async () => {

            if (!id) {
                return;
            }

            try {
                dispatch(getPatient(Number(id)))
            } catch (err) {
                console.error("Failed to update Docotor", err);
            }

        }

        findPatient();

    }, [id, dispatch])

    useEffect(() => {

        if (patient) {
            setName(patient.name || "");
            setEmail(patient.email || "");
            setPhoneNumber(patient.phoneNumber || "");
            setAge(patient.age || "");
            setGender(patient.gender || "Male");
            setArea(patient.area || "");
            setDistrict(patient.district || "");
            setState(patient.state || "");
        }

    }, [patient])

    const handleUpdate = async (e: any) => {

        e.preventDefault();

        if (!id || !patient) {
            return;
        }

        const patientData = {
            name,
            email,
            phoneNumber,
            age,
            gender,
            area,
            district,
            state
        }

        try {
            await dispatch(updateProfile(
                {
                    patientData
                })).unwrap()

            alert("Profile updated successfully")

            setTimeout(() => {
                navigate(`/login`)
            }, 300)

        } catch (err: any) {
            setError(err?.message || "Email or mobile number already exists");
        }

    }

    const handleCancel = (e: any) => {
        e.preventDefault()

        if (window.confirm("Are you sure you want to reset the changes?")) {
            navigate(-1)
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
                    Update Your Profile
                </h1>
            </div>

            <Card className="ml-45 mt-5 w-[67%]">

                <CardHeader>
                    <CardTitle className="text-2xl">Patient Information</CardTitle>
                    <CardDescription className="text-md">Provide your information in this form</CardDescription>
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
                                    <FieldLabel htmlFor="phoneNumber">Mobile</FieldLabel>
                                    <Input
                                        id="phoneNumber"
                                        type="text"
                                        value={phoneNumber}
                                        placeholder="Ex: 9100103251"
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="age">Age</FieldLabel>
                                    <Input
                                        id="age"
                                        type="number"
                                        value={age}
                                        placeholder="Ex: 0"
                                        onChange={(e) => setAge(e.target.value)}
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="gender">Gender</FieldLabel>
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
                                </Field>

                            </div>

                            <h2 className="mb-4 text-lg font-medium text-slate-900">
                                Address details
                            </h2>

                            <div className="mt-7 flex gap-4 mb-7">

                                <Field>
                                    <FieldLabel htmlFor="area">Area</FieldLabel>
                                    <Input
                                        id="area"
                                        type="text"
                                        value={area}
                                        placeholder="Ex: Your address"
                                        onChange={(e) => setArea(e.target.value)}
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="district">District</FieldLabel>
                                    <Input
                                        id="district"
                                        type="text"
                                        value={district}
                                        placeholder="Ex: Guntur"
                                        onChange={(e) => setDistrict(e.target.value)}
                                        required
                                    />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="state">State</FieldLabel>
                                    <Input
                                        id="state"
                                        type="text"
                                        value={state}
                                        placeholder="Ex: Telangana"
                                        onChange={(e) => setState(e.target.value)}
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

export default UpdatePatientProfile
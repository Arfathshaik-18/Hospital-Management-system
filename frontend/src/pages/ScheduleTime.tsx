import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { useEffect, useState } from "react"
import { Separator } from "@/components/ui/separator"

import { getDoctor, updateScheduleTime } from "@/slices/doctor.slice"
import { CalendarDays } from "lucide-react"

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

import { Button } from "@/components/ui/button"
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent
} from "@/components/ui/card"
import { useNavigate } from "react-router-dom"

const ScheduleTime = () => {

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const user = useSelector(
        (state: RootState) => state.auth.user
    )

    const id = user?.id

    const doctor = useSelector(
        (state: RootState) => state.doctor.doctor
    )

    const [startDay, setStartDay] = useState("Monday");
    const [endDay, setEndDay] = useState("Friday");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    const [error, setError] = useState("");

    const days = [
        { label: "Sunday", value: "Sunday" },
        { label: "Monday", value: "Monday" },
        { label: "Tuesday", value: "Tuesday" },
        { label: "Wednesday", value: "Wednesday" },
        { label: "Thursday", value: "Thursday" },
        { label: "Friday", value: "Friday" },
        { label: "Saturday", value: "Saturday" }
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
            setStartDay(doctor.startDay || "");
            setEndDay(doctor.endDay || "");
            setStartTime(doctor.startTime || "");
            setEndTime(doctor.endTime || "");
        }

    }, [doctor])

    const handleUpdate = async (e: any) => {
    
            e.preventDefault();
    
            if (!id || !doctor) {
                return;
            }
    
            const doctorData = {
                startDay,
                endDay,
                startTime,
                endTime
            }
    
            try {

                await dispatch(updateScheduleTime(doctorData)).unwrap()
    
                alert("Schedule time updated successfully")
    
                setTimeout(() => {
                    navigate(`/`)
                }, 300)
    
            } catch (err: any) {
                setError(err?.message || "Problem while updating schedule time");
            }
    
        }

        const handleClear = async (e: any) => {
            e.preventDefault()

            if (window.confirm("Are you sure you want to reset the changes?")) {
                navigate('/')
            }
        }

    return (
        <div className="bg-slate-50 pt-29 px-7 pb-10 w-full min-h-screen">

            <header className="mb-6 flex ">

                <div>
                    <CalendarDays className="h-17 w-23" />
                </div>

                <div className="ml-5">
                    <h1 className="font-bold text-3xl">Manage Weekly Availability</h1>
                    <p className="font-sans text-md text-slate-500 mt-1">
                        Configure working days and shift hours
                    </p>
                </div>

            </header>

            <Separator />

            <Card className="ml-20 mt-9 w-[87%]">

                <CardHeader>
                    <CardTitle className="text-2xl">Update Availability Details</CardTitle>
                </CardHeader>

                <Separator />

                <CardContent>

                    <form className="space-y-8" onSubmit={handleUpdate}>

                        {error && <div className="bg-rose-50 text-rose-600 text-center p-2">{error}</div>}

                        <div>

                            <h2 className="mt-4 mb-2 text-lg font-medium text-slate-900">
                                Select weekly routine range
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

                            <div>

                                <h2 className="mt-4 mb-2 text-lg font-medium text-slate-900">
                                    Define Active Shift hours
                                </h2>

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

                            </div>

                            <Separator />

                            <div className="flex flex-row gap-4 justify-end mt-7 w-full">

                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleClear}
                                >
                                    Cancel
                                </Button>

                                <Button type="submit">
                                    Save Schedule changes
                                </Button>

                            </div>

                        </div>
                    </form>

                </CardContent>


            </Card>


        </div>
    )
}

export default ScheduleTime
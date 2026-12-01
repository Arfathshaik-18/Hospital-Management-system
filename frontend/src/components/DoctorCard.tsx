import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { CircleCheck, StethoscopeIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface DoctorDetailCardProps {
    doctor: any
}

const DoctorCard = ({ doctor }: DoctorDetailCardProps) => {

    const navigate = useNavigate();

    return (
        <Card
            className="mt-7 w-77 shadow-md pr-3 mr-3 cursor-default"
            onClick={() => navigate(`/doctor/${doctor.id}`)}
        >
            <CardContent className="p-5">
                <div className="flex items-center justify-between">

                    <div
                        className="flex items-center gap-4"
                    >
                        <StethoscopeIcon className="h-16 w-13 rounded-full object-cover" />
                        <div>
                            <h2 className="text-xl font-semibold">
                                {doctor.name}
                            </h2>
                            <p className="text-sm text-muted-foreground w-fit">
                                {doctor.email}
                            </p>
                            <p className="text-md text-muted-foreground">
                                {doctor.specialization}
                            </p>
                        </div>
                    </div>



                </div>

                <div className="mt-5 border-t pt-2">

                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                            Mobile
                        </span>
                        <span className="font-medium">
                            {doctor.mobile}
                        </span>
                    </div>

                    {(doctor?.status === "Active") && (
                        <div className="mt-3 flex justify-between text-sm">
                            <span className="text-muted-foreground">
                                Status
                            </span>
                            <div className="flex items-center gap-2  font-medium text-green-500">
                                <CircleCheck className="h-4 w-4 text-green-500" />
                                <span>{doctor.status}</span>
                            </div>
                        </div>
                    )}

                    {(doctor?.status === "On Leave") && (
                        <div className="mt-3 flex justify-between text-sm">
                            <span className="text-muted-foreground">
                                Status
                            </span>
                            <div className="flex items-center gap-2  font-medium text-blue-500">
                                <CircleCheck className="h-4 w-4 text-blue-500" />
                                <span>{doctor.status}</span>
                            </div>
                        </div>
                    )}


                    {(doctor?.status === "Inactive") && (
                        <div className="mt-3 flex justify-between text-sm">
                            <span className="text-muted-foreground">
                                Status
                            </span>
                            <div className="flex items-center gap-2  font-medium text-red-500">
                                <CircleCheck className="h-4 w-4 text-red-500" />
                                <span>{doctor.status}</span>
                            </div>
                        </div>
                    )}

                </div>
            </CardContent>
        </Card>
    );
};

export default DoctorCard;
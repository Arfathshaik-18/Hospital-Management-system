import api from "@/api/axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const getDoctors = createAsyncThunk(

    "doctors/ getDoctors",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/doctors');
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const getDoctor = createAsyncThunk(

    "doctors/getDoctor",

    async (id: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/doctors/${id}`);
            return response.data.data

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const createDoctor = createAsyncThunk(

    "doctors/createDoctors",

    async (doctorData: any, { rejectWithValue }) => {

        try {

            const response = await api.post('/doctors', doctorData);
            return response.data.data

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message) || "Validation failed"
        }
    }
)

export const deleteDoctor = createAsyncThunk(

    "doctors/removeDoctors",

    async (id: number, { rejectWithValue }) => {

        try {

            const response = await api.delete(`/doctors/${id}`);
            return response.data.data

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const updateDoctor = createAsyncThunk(

    "doctors/updateDoctor",

    async ({ id, doctorData }: { id: number, doctorData: any }, { rejectWithValue }) => {

        try {

            const response = await api.put(`/doctors/${id}`, doctorData);
            return response.data.data

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const updateScheduleTime = createAsyncThunk(

    "scheduleTime/doctor",

    async ( doctorData: any, { rejectWithValue }) => {

        try {

            const response = await api.put('/doctor/scheduleTime', doctorData);
            return response.data.data

        } catch (err : any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const searchDoctor = createAsyncThunk(

    "doctors/searchDoctors",

    async ({ name, specialization }: { name?: string, specialization?: string }, { rejectWithValue }) => {

        try {

            const params = new URLSearchParams();

            if (name) {
                params.append("name", name)
            }

            if (specialization) {
                params.append("specialization", specialization)
            }

            const response = await api.get(`/doctors/search?${params.toString()}`);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const updateDoctorStatus = createAsyncThunk(

    "doctor/updateDoctorStatus",

    async ({ id, status }: { id: number, status: "Active" | "On Leave" | "Inactive" }, { rejectWithValue }) => {

        try {

            const response = await api.patch(`/doctor/${id}/status`, { status });
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const getMyAppointments = createAsyncThunk(

    "appointments/myAppointments",

    async (_, {rejectWithValue}) => {

        try {

            const response = await api.get('/doctors/my-appointments');
            return response.data.data

        } catch (err : any) {
            return rejectWithValue(err.response?.data?.message);
        }
    }
)

export const updateDoctorProfile = createAsyncThunk(

    "doctor/updateDoctorProfile",

    async (doctorData: any, {rejectWithValue}) => {

        try {

            const response = await api.put('/doctor/my-profile', doctorData);
            return response.data.data;

        } catch (err : any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

const doctorSlice = createSlice({

    name: "doctor",

    initialState: {
        doctors: [] as any,
        doctor: null as any,
        myAppointments: [] as any,
        loading: false,
        error: null as any
    },

    reducers: {},

    extraReducers: (builder) => {

        builder.addCase(getDoctors.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getDoctors.fulfilled, (state, action) => {
            state.loading = false;
            state.doctors = action.payload;
        })

        builder.addCase(getDoctors.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getDoctor.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getDoctor.fulfilled, (state, action) => {
            state.loading = false;
            state.doctor = action.payload;
        })

        builder.addCase(getDoctor.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(createDoctor.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(createDoctor.fulfilled, (state, action) => {
            state.loading = false;
            state.doctors.push(action.payload);
        })

        builder.addCase(createDoctor.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteDoctor.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(deleteDoctor.fulfilled, (state, action) => {
            state.loading = false;
            state.doctors = state.doctors.filter(
                (doctor: any) => doctor.id !== action.payload
            )
        })

        builder.addCase(deleteDoctor.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateDoctor.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateDoctor.fulfilled, (state, action) => {
            state.loading = false;

            const index = state.doctors.findIndex(
                (doctor: any) => doctor.id === action.payload.id
            )

            if (index !== -1) {
                state.doctors = action.payload
            }

            state.doctor = action.payload
        })

        builder.addCase(updateDoctor.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateDoctorProfile.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(updateDoctorProfile.fulfilled, (state, action) => {
            state.loading = false;
            
            const index = state.doctors.findIndex(
                (doctor: any) => doctor.id === action.payload.id
            )

            if (index !== -1) {
                state.doctors[index] = action.payload
            }

            state.doctor = action.payload
        })

        builder.addCase(updateDoctorProfile.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateScheduleTime.pending, (state) => {
            state.loading = true
        })

        builder.addCase(updateScheduleTime.fulfilled, (state, action) => {
            state.loading = false

            const index = state.doctors.findIndex(
                (doctor: any) => doctor.id === action.payload.id
            )

            state.doctors[index] = action.payload

            state.doctor = action.payload
        })

        builder.addCase(updateScheduleTime.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(searchDoctor.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(searchDoctor.fulfilled, (state, action) => {
            state.loading = false;
            state.doctors = action.payload;
        })

        builder.addCase(searchDoctor.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateDoctorStatus.pending, (state) => {
            state.loading = true
        })

        builder.addCase(updateDoctorStatus.fulfilled, (state, action) => {
            state.loading = false;

            if (!state.doctors) {
                state.doctors = [];
            }

            const index = state.doctors.findIndex(
                (doctor: any) => doctor.id === action.payload?.id
            )

            if (index !== -1) {
                state.doctors[index] = action.payload;
            }
        })

        builder.addCase(updateDoctorStatus.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getMyAppointments.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getMyAppointments.fulfilled, (state, action) => {
            state.loading = false;
            state.myAppointments = action.payload;
        })

        builder.addCase(getMyAppointments.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })
    }
})

export default doctorSlice.reducer;
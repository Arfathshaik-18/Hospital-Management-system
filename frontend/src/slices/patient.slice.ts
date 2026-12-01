import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axios";

export const getPatients = createAsyncThunk(

    "patients/getPatients",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/patients');
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const getPatient = createAsyncThunk(

    "patients/getPatient",

    async (id: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/patients/${id}`);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const searchPatient = createAsyncThunk(

    "patients/searchPatient",

    async ({ patientName, phoneNumber }: { patientName?: string, phoneNumber?: string }, { rejectWithValue }) => {

        try {

            const params = new URLSearchParams();

            if (patientName) {
                params.append("patientName", patientName)
            }

            if (phoneNumber) {
                params.append("phoneNumber", phoneNumber)
            }

            const response = await api.get(`/patients/search?${params.toString()}`);
            return response.data.data

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const createPatient = createAsyncThunk(

    "patient/createPatient",

    async (patientData: any, { rejectWithValue }) => {

        try {

            const response = await api.post('/patients', patientData);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const bookAppointment = createAsyncThunk(

    "appointment/bookAppointment",

    async ({ doctorId, appointmentDate, meetingTime, endingTime }: { doctorId: number, appointmentDate:string, meetingTime: string, endingTime: string }, { rejectWithValue }) => {

        try {

            const response = await api.post(`/doctors/${doctorId}/patients`,  {appointmentDate, meetingTime, endingTime });
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message) || "Booking Failed"
        }
    }
)

export const getMyAppointments = createAsyncThunk(

    "apointments/myAppointments",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/my-appointments');
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const updateProfile = createAsyncThunk(

    "patient/editProfile",

    async (patientData: any , {rejectWithValue} ) => {

        try {

            const response = await api.put('/updateProfile', patientData);
            return response.data.data

        } catch (err : any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

const patientSlice = createSlice({

    name: "patient",

    initialState: {
        patients: [] as any,
        patient: null as any,
        appointments: [] as any,
        loading: false,
        error: null as any
    },

    reducers: {},

    extraReducers: (builder) => {

        builder.addCase(getPatients.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getPatients.fulfilled, (state, action) => {
            state.loading = false;
            state.patients = action.payload;
        })

        builder.addCase(getPatients.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getPatient.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getPatient.fulfilled, (state, action) => {
            state.loading = false;
            state.patient = action.payload;
        })

        builder.addCase(getPatient.rejected, (state, action) => {
            state.loading = false;
            state.patient = action.payload as any;
        })

        builder.addCase(searchPatient.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(searchPatient.fulfilled, (state, action) => {
            state.loading = false;
            state.patients = action.payload
        })

        builder.addCase(searchPatient.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(createPatient.pending, (state) => {
            state.loading = true
        })

        builder.addCase(createPatient.fulfilled, (state, action) => {
            state.loading = false;
            state.patients.push(action.payload);
        })

        builder.addCase(createPatient.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(bookAppointment.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(bookAppointment.fulfilled, (state, action) => {
            state.loading = false;
            state.appointments.push(action.payload);
        })

        builder.addCase(bookAppointment.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getMyAppointments.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getMyAppointments.fulfilled, (state, action) => {
            state.loading = false;
            state.appointments = action.payload
        })

        builder.addCase(getMyAppointments.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateProfile.pending, (state) => {
            state.loading = true
        })

        builder.addCase(updateProfile.fulfilled, (state, action) => {
            state.loading = false

            const index = state.patients.findIndex(
                (patient: any) => patient.id === action.payload.id
            )

            if (index !== -1) {
                state.patients[index] = action.payload
            }

            state.patient = action.payload
        })

        builder.addCase(updateProfile.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any
        })

    }
})

export default patientSlice.reducer
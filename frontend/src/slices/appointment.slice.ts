import api from "@/api/axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const getAppointments = createAsyncThunk(

    "appointements/getAppointments",

    async (_, { rejectWithValue }) => {

        try {

            const response = await api.get('/appointments');
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const getAppointment = createAsyncThunk(

    "appointment/getAppointment",

    async (id: number, { rejectWithValue }) => {

        try {

            const response = await api.get(`/appointment/${id}`);
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const deleteAppointment = createAsyncThunk(

    "appointment/deleteAppointment",

    async (id: number, { rejectWithValue }) => {
        try {

            const response = await api.delete(`/appointment/${id}`);
            return response.data.data

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const updateAppointmentStatus = createAsyncThunk(

    "appointment/updateAppointmentStatus",

    async ({ id, status }: { id: number, status: "Active" | "Scheduled" | "Completed" | "Cancelled" }, { rejectWithValue }) => {

        try {

            const response = await api.patch(`/appointment/${id}/status`, { status });
            return response.data.data;

        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

export const getBookedSlots = createAsyncThunk(
    
    "slots/doctors",

    async ({doctorId, appointmentDate} : {doctorId: number, appointmentDate: string}, {rejectWithValue}) => {

        try {

            const response = await api.get(`/doctors/${doctorId}/booked-slots`, {params: {appointmentDate}} );
            return response.data.data

        } catch (err : any) {
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

const appointementSlice = createSlice({

    name: "appointment",

    initialState: {
        appointments: [] as any,
        slots: [] as any,
        appointment: null as any,
        loading: false,
        error: null as any
    },

    reducers: {},

    extraReducers: (builder) => {

        builder.addCase(getAppointments.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getAppointments.fulfilled, (state, action) => {
            state.loading = false;
            state.appointments = action.payload
        })

        builder.addCase(getAppointments.rejected, (state, action) => {
            state.loading = true;
            state.error = action.payload as any;
        })

        builder.addCase(getAppointment.pending, (state) => {
            state.loading = true;
        })

        builder.addCase(getAppointment.fulfilled, (state, action) => {
            state.loading = false;
            state.appointment = action.payload
        })

        builder.addCase(getAppointment.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(deleteAppointment.pending, (state) => {
            state.loading = true
        })

        builder.addCase(deleteAppointment.fulfilled, (state, action) => {
            state.loading = false;
            state.appointments = state.appointments.filter(
                (appointement: any) => appointement.id !== action.payload
            )
        })

        builder.addCase(deleteAppointment.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(updateAppointmentStatus.pending, (state) => {
            state.loading = true
        })

        builder.addCase(updateAppointmentStatus.fulfilled, (state, action) => {
            state.loading = false;

            if (!state.appointments) {
                state.appointments = []
            }

            const index = state.appointments.findIndex(
                (appointment: any) => appointment.id === action.payload?.id
            )

            if (index !== -1) {
                state.appointments[index] = action.payload
            }
        })

        builder.addCase(updateAppointmentStatus.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

        builder.addCase(getBookedSlots.pending, (state) => {
            state.loading = true
        })

        builder.addCase(getBookedSlots.fulfilled, (state, action) => {
            state.loading = false;
            state.slots = action.payload
        })

        builder.addCase(getBookedSlots.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as any;
        })

    }
})

export default appointementSlice.reducer
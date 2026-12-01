import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({

    name : "auth",

    initialState : {
        user: JSON.parse(localStorage.getItem("user") || "null"), //turns to object
        token: localStorage.getItem("token")
    },

    reducers : {
        login : (state, action) => {

            state.user = action.payload.user,
            state.token = action.payload.token

            localStorage.setItem("user",JSON.stringify(action.payload.user)),
            localStorage.setItem("token", action.payload.token)

        },

        logout : (state) => {

            state.user = null,
            state.token = null

            localStorage.removeItem("user"),
            localStorage.removeItem("token")

            localStorage.clear()
        }
    }
})

export const {login, logout} = authSlice.actions
export default authSlice.reducer;
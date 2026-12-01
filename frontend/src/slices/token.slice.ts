import { createSlice } from "@reduxjs/toolkit";

const tokenSlice = createSlice ({

    name : "token",

    initialState : {
        token : localStorage.getItem("token")
    },

    reducers: {

        login : (state, action) => {
            state.token = action.payload.token
            localStorage.setItem("token",action.payload.token)
        },

        logout : (state) => {
            state.token = null,
            localStorage.removeItem("token")
        }
    }

})

export const {login, logout} = tokenSlice.actions
export default tokenSlice.reducer


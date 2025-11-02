import { createSlice } from "@reduxjs/toolkit";

export const uiSlice = createSlice({
    name: 'ui',
    initialState:{
        isDateModalOpend: false
    },
    reducers: {
        onOpenDateModal:(state) =>{
            state.isDateModalOpend = true
        },
        onCloseDateModal:(state) =>{
            state.isDateModalOpend = false
        },
    }
})

export const {onOpenDateModal, onCloseDateModal} = uiSlice.actions;
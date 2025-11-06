import { createSlice } from "@reduxjs/toolkit";
import { addHours } from "date-fns";

interface TempProps {
    _id: number;
    title: string;
    notes: string;
    start: Date;
    end: Date;
    bgcolor: string;
    user: {
        _id: string;
        name: string;
    }
}

const tempEvent:TempProps = {
    _id: new Date().getTime(),
    title: 'Nose que poner',
    notes: 'Comprar algo',
    start: new Date(),
    end: addHours(new Date(), 2),
    bgcolor: '#fafafa',
    user: {
        _id: '123',
        name: ' Diego'
    }
}

export const calendarSlice = createSlice({
    name: 'calendar',
    initialState: {
        events: [
            tempEvent
        ],
        activeEvent: null as TempProps | null
    },
    reducers: {
        onSetActiveEvent: (state, { payload }) => {
            state.activeEvent = payload
        },
        onAddNewEvent: (state, { payload }) => {
            state.events.push(payload);
            state.activeEvent = null;
        },
        onUpdateEvent: (state, { payload }) => {
            state.events = state.events.map(event => {
                if (event._id === payload._id) {
                    return payload
                }
                return event;
            })
        },
        onDeleteEvent: (state) => {
            if (!state.activeEvent) return;

            const activeEventId = state.activeEvent._id;
            state.events = state.events.filter((event:TempProps) => event._id !== activeEventId);
            state.activeEvent = null;
        }
    }
})

export const { onSetActiveEvent, onAddNewEvent, onUpdateEvent, onDeleteEvent } = calendarSlice.actions;
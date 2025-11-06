import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "./useUiStore";
import { onAddNewEvent, onDeleteEvent, onSetActiveEvent, onUpdateEvent } from "../store/calendar/calendarSlice";

interface CalendarEvent {
    id?: string;
    title: string;
    notes: string;
    start: Date;
    end: Date;
    bgcolor?: string;
    user?: {
        _id: string;
        name: string;
    };
}

export const useCalendarStore = () => {

    const dispatch = useDispatch();
    const { events, activeEvent } = useSelector((state: RootState) => state.calendar);

    const setActiveEvent = (calendarEvent: CalendarEvent) => {
        dispatch(onSetActiveEvent(calendarEvent))
    }

    const startSavingEvent = async (calendarEvent: CalendarEvent) => {
        //Todo: llegar al backend

        // Todo bien

        if (calendarEvent.id) {
            //Actualizando
            dispatch(onUpdateEvent({...calendarEvent}))
        } else {
            // Creando
            dispatch(onAddNewEvent({ ...calendarEvent, id: new Date().getTime().toString() }))
        }
    }

    const startDeletingEvent = () =>{
        dispatch(onDeleteEvent());
    }

    return {
        activeEvent,
        events,
        hasEventSelected: !!activeEvent,

        setActiveEvent,
        startSavingEvent,
        startDeletingEvent
    }


}

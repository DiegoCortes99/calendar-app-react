import { Calendar, type EventPropGetter, type View } from "react-big-calendar";
import 'react-big-calendar/lib/css/react-big-calendar.css'

import { Navbar } from "../components/Navbar";
import { localizer} from "../../helpers/calendarLocalizer";
import { getMessagesES } from "../../helpers/getMessages";
import { CalendarEvent } from "../components/CalendarEvent";
import { useState } from "react";
import { CalendarModal } from "../components/CalendarModal";
import { useUiStore } from "../../hooks/useUiStore";
import { useCalendarStore } from "../../hooks/useCalendarStore";
import { FabAddNew } from "../components/FabAddNew";
import { FabDelete } from "../components/FabDelete";

interface User {
    _id: string;
    name: string;
}

interface CalendarEvent {
    title: string;
    notes: string;
    start: Date;
    end: Date;
    bgcolor: string;
    user: User;
}

export const CalendarPage = () => {

    const {openDateModal} = useUiStore();
    const {events, setActiveEvent} = useCalendarStore();

    const [currentView, setCurrentView] = useState<View>(()=>{
        return (localStorage.getItem('lastView') as View) || 'month'
    });

    const eventStyleGetter: EventPropGetter<CalendarEvent> = (event, start, end, isSelected) =>{

        const style = {
            backgroundColor: '#347CF7',
            borderRadius: '0px',
            opacity: 0.8,
            color: 'white'
        }

        return{
            style
        }
    }

    const onDoubleClick = (event:CalendarEvent):void =>{
        openDateModal();
    }

    const onSelect = (event:CalendarEvent):void =>{
        setActiveEvent(event)
    }

    const onViewChanged = (event: View) => {
        localStorage.setItem('lastView', event);
        setCurrentView(event); // Actualizamos el estado con la nueva vista
    }


    return (
        <>
            <Navbar />

            <Calendar
                culture="es"
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 'calc( 100vh - 80px )' }}
                messages={getMessagesES()}
                eventPropGetter={ eventStyleGetter }
                components={{
                    event: CalendarEvent
                }}
                onDoubleClickEvent={onDoubleClick}
                onSelectEvent={onSelect}
                onView={onViewChanged}
                view={currentView}
                views={['month', 'week', 'day', 'agenda']}
            />
            <CalendarModal/>
            <FabAddNew/>
            <FabDelete/>
        </>
    );
};

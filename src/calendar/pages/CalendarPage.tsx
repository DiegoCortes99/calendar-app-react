import { Calendar, type EventPropGetter, type View } from "react-big-calendar";
import 'react-big-calendar/lib/css/react-big-calendar.css'

import { addHours } from "date-fns";
import { Navbar } from "../components/Navbar";
import { localizer} from "../../helpers/calendarLocalizer";
import { getMessagesES } from "../../helpers/getMessages";
import { CalendarEvent } from "../components/CalendarEvent";
import { useState } from "react";
import { CalendarModal } from "../components/CalendarModal";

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

const events: CalendarEvent[] = [{
    title: 'Nose que poner',
    notes: 'Comprar algo',
    start: new Date(),
    end: addHours(new Date(), 2),
    bgcolor: '#fafafa',
    user: {
        _id: '123',
        name: 'Diego'
    }
}]

export const CalendarPage = () => {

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
        console.log({doubleClick: event});
        
    }

    const onSelect = (event:CalendarEvent):void =>{
        console.log({click: event});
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
        </>
    );
};

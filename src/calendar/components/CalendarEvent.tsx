
interface Props{
    event:any;
}

export const CalendarEvent = ({event}:Props) => {

    const {title, user} = event

    return (
        <>
            <strong>{title}</strong>
            <strong>{user.name}</strong>

        </>
    )
}

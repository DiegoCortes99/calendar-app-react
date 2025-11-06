import { addHours } from "date-fns";
import { useCalendarStore } from "../../hooks/useCalendarStore";
import { useUiStore } from "../../hooks/useUiStore"

export const FabAddNew = () => {

    const { openDateModal } = useUiStore();
    const { setActiveEvent } = useCalendarStore();

    const handleCickModal = () => {
        setActiveEvent({
            title: '',
            notes: '',
            start: new Date(),
            end: addHours(new Date(), 2),
            bgcolor: '#fafafa',
            user: {
                _id: '123',
                name: 'Diego'
            }
        })

        openDateModal();
    }

    return (
        <button className="btn btn-primary fab" onClick={handleCickModal}>
            <i className="fas fa-plus"></i>
        </button>
    )
}

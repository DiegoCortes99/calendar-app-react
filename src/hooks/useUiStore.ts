import { useDispatch, useSelector } from "react-redux"
import type { store } from "../store/store"
import { onCloseDateModal, onOpenDateModal } from "../store/ui/uiSlice";

export type RootState = ReturnType<typeof store.getState>

export const useUiStore = () =>{
    const dispatch = useDispatch();
    const {isDateModalOpend} = useSelector( (state:RootState) => state.ui )

    const openDateModal = () =>{
        dispatch(onOpenDateModal())
    }

    const closeDateModal = () =>{
        dispatch(onCloseDateModal())
    }

    return {
        // Propiedades
        isDateModalOpend,


        // Metodos
        openDateModal,
        closeDateModal
    }
}
import { createContext, useState } from "react"
import ContactState from '../TestData/TestData'

//Creamos el contexto
export const ContactContext = createContext()

//Creamos el componente proveedor de contexto
export default function ContactContextProvider(props) {

    const initialContactState = ContactState

    const [contacts, setContacts] = useState(initialContactState)

    //Este providerValues es el objeto que retorna mi contexto cuando se lo quiera consumir
    const providerValues = {
        contacts: contacts
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}
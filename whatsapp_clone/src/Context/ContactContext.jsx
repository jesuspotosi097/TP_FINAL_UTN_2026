import { createContext, useState } from "react"
import ContactState from '../TestData/TestData'

//Creamos el contexto
export const ContactContext = createContext()

//Creamos el componente proveedor de contexto
export default function ContactContextProvider(props) {

    const initialContactState = ContactState

    const [contacts, setContacts] = useState(initialContactState)

    function getContactById(contactId) {
        return contacts.find((contact) => String(contact.id) === String(contactId))
    }

    function addMessage(contactId, contenido) {
        const newMessage = {
            id: Date.now(),
            autorId: "yo",
            contenido: contenido,
            estado: "ENVIADO",
            fecha: new Date().toISOString(),
        }
        setContacts((prevContacts) =>
            prevContacts.map((contact) =>
                String(contact.id) === String(contactId)
                    ? { ...contact, mensajes: [...contact.mensajes, newMessage] }
                    : contact
            )
        )
    }

    //Al abrir un chat marcamos como visto todo lo que nos mandaron
    function markAsRead(contactId) {
        setContacts((prevContacts) =>
            prevContacts.map((contact) => {
                if (String(contact.id) !== String(contactId)) return contact
                
                const hasUnread = contact.mensajes.some(
                    (mensaje) => mensaje.autorId !== "yo" && mensaje.estado !== "VISTO"
                )
                /*Si no hay actualizaciones*/
                if (!hasUnread) return contact
                return {
                    ...contact,
                    mensajes: contact.mensajes.map((mensaje) =>
                        /*Seteamos como visto*/
                        mensaje.autorId !== "yo" ? { ...mensaje, estado: "VISTO" } : mensaje
                    ),
                }
            })
        )
    }

    //Este providerValues es el objeto que retorna mi contexto cuando se lo quiera consumir
    const providerValues = {
        contacts: contacts,
        getContactById: getContactById,
        addMessage: addMessage,
        markAsRead: markAsRead,
    }
    return (
        <ContactContext.Provider
            value={providerValues}
        >
            {props.children}
        </ContactContext.Provider>
    )
}

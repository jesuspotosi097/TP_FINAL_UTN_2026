import { useState } from "react"
import ContactSearch from "./ContactSearch/ContactSearch"
import ContactFilter from "./ContactFilter/ContactFilter"
import ContactHeader from "./ContactHeader/ContactHeader"
import ContactList from "./ContactList/ContactList"
import "./ContactPanel.css"

function ContactPanel() {
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("all");
    return (
        <section className="contact-panel">
            <div className="contact-panel-tools">
                <ContactHeader
                    TitleHeader='WhatsApp'
                    title1='Menu'
                    title2='Nuevo chat'
                />

                <ContactSearch
                    value={search}
                    onChange={setSearch}
                />

                <ContactFilter
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                />
            </div>
            <div className="contact-panel-list">
                <ContactList search={search} activeFilter={activeFilter} />
            </div>
        </section>
    )
}
export default ContactPanel

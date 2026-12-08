
import "./ContactFilter.css"

const filters = [
    { id: "all", label: "Todos" },
    { id: "unread", label: "No leídos" },
    { id: "favorites", label: "Favoritos" },
    { id: "groups", label: "Grupos" }
]

function ContactFilters({ activeFilter, onFilterChange }) {
    return (
        <div className="contact-filters">
            {filters.map((filter) => (
                <button
                    key={filter.id}
                    className={`filter-button ${
                        activeFilter === filter.id ? "active" : ""
                    }`}
                    onClick={() => onFilterChange(filter.id)}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    )
}

export default ContactFilters

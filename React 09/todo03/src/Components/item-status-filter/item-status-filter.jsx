import "./item-status-filter.css";

const ItemStatusFilter = ({ filter, onFilterChange }) => {
    return (
        <div className="btn-group">
            <button
                className={filter === "all"
                    ? "btn btn-info"
                    : "btn btn-outline-secondary"}
                type="button"
                onClick={() => onFilterChange("all")}
            >
                All
            </button>

            <button
                className={filter === "active"
                    ? "btn btn-info"
                    : "btn btn-outline-secondary"}
                type="button"
                onClick={() => onFilterChange("active")}
            >
                Active
            </button>

            <button
                className={filter === "done"
                    ? "btn btn-info"
                    : "btn btn-outline-secondary"}
                type="button"
                onClick={() => onFilterChange("done")}
            >
                Done
            </button>
        </div>
    );
};

export default ItemStatusFilter;

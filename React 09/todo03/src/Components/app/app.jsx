import React, { Component } from "react";
import AppHeader from "../app-header";
import SearchPanel from "../search-panel";
import TodoList from "../todo-list";
import ItemStatusFilter from "../item-status-filter";
import "./app.css";
import ItemAddForm from "../item-add-forms";

export default class App extends Component {
    maxId = 100;

    state = {
        todos: [
            { label: "Выйти на перемену", important: false, id: 1, done: false },
            { label: "Курение вредно", important: true, id: 2, done: false },
            { label: "А муха тоже вертолет.", important: false, id: 3, done: false },
            { label: "Но без корбки передач.", important: false, id: 4, done: false },
        ],
        filter: "all",
        search: ""
    };

    onDeleted = (id) => {
        this.setState(({ todos }) => {
            const index = todos.findIndex(item => item.id === id);
            return {
                todos: [
                    ...todos.slice(0, index),
                    ...todos.slice(index + 1)
                ]
            };
        });
    };

    onItemAdded = (text) => {
        this.setState(({ todos }) => {
            const newItem = {
                label: text,
                important: false,
                done: false,
                id: this.maxId++
            };
            return {
                todos: [...todos, newItem]
            };
        });
    };

    toggleProperty = (arr, id, propName) => {
        const idx = arr.findIndex(item => item.id === id);
        const oldItem = arr[idx];
        const item = { ...oldItem, [propName]: !oldItem[propName] };

        return [
            ...arr.slice(0, idx),
            item,
            ...arr.slice(idx + 1)
        ];
    };

    onToggleDone = (id) => {
        this.setState(({ todos }) => {
            return {
                todos: this.toggleProperty(todos, id, "done")
            };
        });
    };

    onToggleImportant = (id) => {
        this.setState(({ todos }) => {
            return {
                todos: this.toggleProperty(todos, id, "important")
            };
        });
    };

    onSearchChange = (search) => {
        this.setState({ search });
    };

    searchItems(items, search) {
        if (search.length === 0) return items;

        return items.filter(item =>
            item.label.toLowerCase().indexOf(search.toLowerCase()) > -1
        );
    }

    filterItems(items, filter) {
        if (filter === "active") {
            return items.filter(item => !item.done);
        }
        if (filter === "done") {
            return items.filter(item => item.done);
        }
        return items;
    }

    onFilterChange = (filter) => {
        this.setState({ filter });
    };

    render() {
        const { todos, filter, search } = this.state;

        const doneCount = todos.filter(item => item.done).length;
        const todoCount = todos.length - doneCount;

        const searchedItems = this.searchItems(todos, search);
        const visibleItems = this.filterItems(searchedItems, filter);

        return (
            <div className="App">
                <AppHeader todo={todoCount} done={doneCount} />

                <div className="top-panel d-flex">
                    <SearchPanel onSearchChange={this.onSearchChange} />

                    <ItemStatusFilter
                        filter={filter}
                        onFilterChange={this.onFilterChange}
                    />
                </div>

                <TodoList
                    todos={visibleItems}
                    onToggleDone={this.onToggleDone}
                    onToggleImportant={this.onToggleImportant}
                    onDeleted={this.onDeleted}
                />

                <ItemAddForm onItemAdded={this.onItemAdded} />
            </div>
        );
    }
}

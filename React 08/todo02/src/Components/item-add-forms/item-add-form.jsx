import React, { Component } from 'react';

import './item-add.css';

export default class ItemAddForm extends Component {

    render() {
        return (
            <div className="item-add-form">
                <button
                    className="btn btn-outline-secondary"
                    onClick={()=>this.props.onItemAdded("New Item Added")}
                    >
                    Add Item
                </button>
            </div>
        )
    }
}
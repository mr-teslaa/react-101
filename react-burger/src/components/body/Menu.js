import React, { Component } from "react";
import MenuItem from "./MenuItem";
import DISHES from "../../data/dishes";
import DishDetails from "./DishDetails";

class Menu extends Component {
    state = {
        dishes: DISHES,
        selectedDish: null
    }

    // WHEN A DISH IS SELECTED
    onSelectDish = (dish) => {
        console.log('--- dish selected ----')
        console.log(dish)
        this.setState({ selectedDish: dish })
    }

    render() {
        const menu = this.state.dishes.map(item => {
            return <MenuItem
                dish={item}
                key={item.id}
                onSelectDish={() => this.onSelectDish(item)}
            />
        })

        // DISH DETAILS
        let dishDetails = null;
        if (this.state.selectedDish != null) {
            dishDetails = <DishDetails dish={this.state.selectedDish} />
        }


        return (
            <div className="row">
                <div className="col-4">
                    {menu}
                </div>
                <div className="col-8">
                    {dishDetails}
                </div>
            </div>
        );
    }
}

export default Menu;
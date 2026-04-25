import React from "react";
import LoadComments from "./LoadCommnets";

const DishDetails = props => {

    return (
        <article className="card border-0 shadow-sm">
            <div className="position-relative">
                <img src={props.dish.image} className="card-img-top"
                    style={{ width: 200 }}
                    alt="Image" />
            </div>
            <div className="card-body pb-4">
                <h3 className="h5 mb-0" style={{ cursor: 'pointer' }} onClick={props.onSelectDish}>
                    {props.dish.name}
                </h3>
            </div>
            <div className="card-footer py-4">
                <div className="table-responsive">
                    <table className="table table-striped table-hover">
                        <tbody>
                            <tr>
                                <th>
                                    Food Ttitle:
                                </th>
                                <td>
                                    {props.dish.name}
                                </td>
                            </tr>

                            <tr>
                                <th>
                                    Category:
                                </th>
                                <td>
                                    {props.dish.category}
                                </td>
                            </tr>

                            <tr>
                                <th>
                                    Price:
                                </th>
                                <td>
                                    {props.dish.price}
                                </td>
                            </tr>

                            <tr>
                                <th>
                                    Description:
                                </th>
                                <td>
                                    {props.dish.description}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <LoadComments comments={props.dish.comments} />
                </div>
            </div>
        </article>
    );
}

export default DishDetails;
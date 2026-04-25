import React from "react";

const MenuItem = (props) => {

    return (
        <article className="card border-0 shadow-sm">
            <div className="position-relative">
                <img src={props.dish.image} className="card-img-top"
                    style={{ width: 200 }}
                    alt="Image" />
            </div>
            <div className="card-body pb-4">
                <a href="#"
                    className="badge fs-sm text-light bg-primary text-decoration-none mb-3">
                    {props.dish.category}
                </a>
                <h3 className="h5 mb-0" style={{ cursor: 'pointer' }} onClick={props.onSelectDish}>
                    {props.dish.name}
                </h3>
            </div>
            <div className="card-footer py-4">
                <div className="d-flex justify-content-between align-items-center">
                    <div>
                        <a href="#" className="fw-bold text-dark text-decoration-none">
                            Tk. {props.dish.price}
                        </a>
                    </div>
                </div>
            </div>
        </article >
    );
}

export default MenuItem;
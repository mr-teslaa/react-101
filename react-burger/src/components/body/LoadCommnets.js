import React from "react";


const LoadComments = props => {

    return (
        props.comments.map(comment => {
            return (
                <div className="bg-primary p-2 text-end mb-3">
                    <p className="text-light m-0">{comment.comment}</p>
                    <p className="text-light m-0"> - by {comment.author}</p>
                </div>
            )
        })
    );
}

export default LoadComments;
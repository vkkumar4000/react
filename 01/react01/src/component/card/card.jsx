import React from "react";
import "./card.css";

const Card = () => {
    return (
        <>
        <div className="card">
            <div className="top">
                <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" alt="Cat" />
                <h2>company name</h2>
            </div>
        </div>
        </>
    );
};

export default Card;

import React from "react";
import {useNavigate} from "react-router-dom";

export const PlanCard = ({plan}) => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/plans/${plan.id}`);
    };

    return (
        <div className="col-auto" key={plan.id} onClick={handleClick}>
            <div className="card bg-dark text-white">
                <div className="card-body">
                    <h5 className="card-title">{plan.prompt}</h5>
                    <p className="card-text">{plan.prompt}</p>
                    <div className="progress" style={{ height: "6px"}}>
                        <div className="progress-bar bg-success" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                    <small className="text-muted mt-2 d-block">80% завершено</small>
                </div>
            </div>
        </div>
    )
    ;
};

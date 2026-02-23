import React, {useEffect, useState} from "react";
import axios from "axios";
import { PlanCard } from "../newComponents/PlanCard";

export const PlansPage = () => {
    const [plans, setPlans] = useState([]);

    useEffect(() => {
        axios.get('http://192.168.0.89:3001/api/v1/plans')
            .then((response) => setPlans(response.data))
            .catch((error) => {
                console.error("Ошибка при загрузке планов:", error);
            });
    }, []);

    return (
        <>
            <h2 className="mb-4">🗂️ Plans</h2>
            <div className="container-fluid">
                <div className="row g-3">
                    {
                        plans.map(plan => (
                            <PlanCard plan={plan}/>
                        ))
                    }
                </div>
            </div>
        </>
    );
};
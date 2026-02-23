import {useState} from "react";
import axios from "axios";
import {PlansSidebar} from "./PlansSidebar";


export const PlansPage = () => {
    const [plans, setPlans] = useState({ tasks: [] });

    axios
        .get('http://192.168.0.89:3001/api/v1/plans')
        .then((response) => setPlans(response.data));

    return (
        <div className={'row'}>
            <PlansSidebar plans={plans}/>
        </div>
    );
};

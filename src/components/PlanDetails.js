import {useState} from "react";
import axios from "axios";
import {PlanBlock} from "./PlanBlock";
import {TaskItem} from "./TaskItem";

const DEMO_PROMPT = 'Создай 10 задач и назови их по порядку номерами';

export const PlansPage = async () => {
    const [plans, setPlans] = useState({ tasks: [] });

    const response = await axios
        .get('http://192.168.0.89:3001/api/v1/plans');

    setPlans(response.data);

    return (
        <div className={'col-'}>
            <hr />
            <div className="d-flex justify-content-end mt-2">
                <div className="btn-group float-end">
                    <button className="btn btn-primary" onClick={handleMerge}>merge</button>
                </div>
            </div>
            {localTasks?.length === 0 ? (
                <p style={{fontSize: "1.5em", textAlign: "center"}}>
                    First, describe what needs to be planned and get the tasks list.
                    Tasks can be clarified, accepted and rejected.
                </p>
            ) : (
                localTasks
                    .filter(task => !["rejected", "merged"].includes(task.status))
                    .map(task => (
                        <TaskItem
                            key={task.id}
                            planId={plan.id}
                            task={task}
                            onTaskChange={updateTask}
                            onTaskSelectChanged={taskSelectChanged}
                        />
                    ))
            )}
        </div>
    );
};

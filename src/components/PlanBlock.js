import {useEffect, useState} from "react";
import { TaskItem } from "./TaskItem";
import axios from "axios";

export const PlanBlock = ({ plan, tasks }) => {
    const [localTasks, setLocalTasks] = useState(tasks);
    const selectedTasks = [];

    useEffect(() => {
        setLocalTasks(tasks);
    }, [tasks]);

    const updateTask = (task) => {
        setLocalTasks(localTasks.map(t => t.id === task.id ? task : t));
    };

    const taskSelectChanged = (selected, taskId) => {
        if (selected && !selectedTasks.includes(taskId)) {
            selectedTasks.push(taskId);
        } else {
            selectedTasks.splice(selectedTasks.indexOf(taskId), 1);
        }
    }


    const handleMerge = async () => {
        const response = await axios.post(`http://192.168.0.89:3001/api/v1/plans/${plan.id}/tasks/merge`, {
            tasksIds: selectedTasks,
        });

        let added = false;

        const newTasksList = localTasks.reduce((newTasks, task) => {
            if (selectedTasks.includes(task.id)) {
                Object.assign(task, { status: 'merged'});
                if (!added) {
                    console.log('ADDED_MERGED', response.data);
                    newTasks.push({...response.data});
                    added = true;
                }
            }

            newTasks.push({...task});

            return newTasks;
        }, []);

        setLocalTasks(newTasksList);
    }

    return (
        <div style={{ width: "50%", marginLeft: "25%" }}>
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
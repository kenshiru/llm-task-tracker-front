import React, {useEffect, useState} from "react";
import {TaskCard} from "../newComponents/TaskCard";
import axios from "axios";
import {useParams} from "react-router-dom";

export const PlanDetailsPage = () => {
    const [localPlan, setLocalPlan] = useState(null);
    const [selectedTasks, setSelectedTasks] = useState([]);

    const {id} = useParams();
    console.log('DETAILS', id);

    useEffect(() => {
        refreshLocalPlan();
    }, []);

    const refreshLocalPlan = async () => {
        axios.get(`http://192.168.0.89:3001/api/v1/plans/${id}`)
            .then((response) => setLocalPlan(response.data))
            .catch((error) => {
                console.error("Ошибка при загрузке планов:", error);
            });
    }

    const onTaskSelectChanged = (selected, taskId) => {
        if (selected && !selectedTasks.includes(taskId)) {
            setSelectedTasks(selectedTasks.concat(taskId));
        } else {
            setSelectedTasks(selectedTasks.filter(t => t !== taskId));
        }
    }

    const handleAccept = async () => {
        await Promise.all(
            selectedTasks.map(
                async (taskId) =>
                    axios.post(`http://192.168.0.89:3001/api/v1/plans/${localPlan.id}/tasks/${taskId}/accept`)
            )
        );

        await refreshLocalPlan();
    };

    const handleReject = async () => {
        await Promise.all(
            selectedTasks.map(
                async (taskId) =>
                    axios.post(`http://192.168.0.89:3001/api/v1/plans/${localPlan.id}/tasks/${taskId}/reject`)
            )
        );

        await refreshLocalPlan();
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0">📋 Tasks</h2>

                <div className="btn-group" role="group" aria-label="Task actions">
                    <button className="btn btn-lg btn-success" onClick={handleAccept}>✔️</button>
                    <button className="btn btn-lg btn-danger" onClick={handleReject}>✖️</button>
                </div>
            </div>
            {localPlan?.tasks && localPlan.tasks.map(task => (
                <TaskCard planId={localPlan.id} task={task} onTaskSelectChanged={onTaskSelectChanged}></TaskCard>
            ))}
        </>
    );
};

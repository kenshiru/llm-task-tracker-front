import { useState } from "react";
import axios from "axios";
import Markdown from "react-markdown";
import remarkGfm from 'remark-gfm'


const STATUS_CLASSES = {
    draft: "badge text-bg-secondary",
    accepted: "badge text-bg-primary",
    rejected: "badge text-bg-danger",
    merged: "badge text-bg-light",
};

export const TaskItem = ({ planId, task, onTaskChange, onTaskSelectChanged }) => {
    const [refineText, setRefineText] = useState('');

    const handleAccept = async () => {
        await axios.post(`http://192.168.0.89:3001/api/v1/plans/${planId}/tasks/${task.id}/accept`);

        onTaskChange({...task, status: "accepted"});
    };

    const handleReject = async () => {
        await axios.post(`http://192.168.0.89:3001/api/v1/plans/${planId}/tasks/${task.id}/reject`);

        onTaskChange({...task, status: "rejected"});
    };

    const handleRefine = async () => {
        const refineResponse = await axios.post(`http://192.168.0.89:3001/api/v1/plans/${planId}/tasks/${task.id}/refine`, {
            prompt: refineText,
        });

        Object.assign(task, refineResponse.data);

        onTaskChange(task);
    };

    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-12 card mb-4">
                    <div className="card-body">
                        <div className="row">
                            <div className="col-auto me-auto">
                                <h5 className="card-title">
                                    <span className={`badge ${STATUS_CLASSES[task.status]}`}>{task.status}</span>{" "}
                                    {task.name}
                                </h5>
                            </div>
                            <div className="col-auto">
                                <input
                                    type="checkbox" className="btn-check"
                                    id={`selected-${planId}-${task.id}`}
                                    autoComplete="off" onChange={(event) => onTaskSelectChanged(event.target.checked, task.id)}/>
                                <label className="btn btn-outline-primary" htmlFor={`selected-${planId}-${task.id}`}>select</label>
                            </div>
                        </div>
                        <p className="card-text">
                            <Markdown remarkPlugins={[remarkGfm]}>{task.description}</Markdown>
                        </p>

                        {task.status === "draft" && (
                            <>
                                <label className="form-label">Refine task</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    value={refineText}
                                    onChange={(e) => setRefineText(e.target.value)}
                                />
                                <div className="btn-group mt-2">
                                    <button className="btn btn-info" disabled={!refineText} onClick={handleRefine}>
                                        refine
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                    <hr />
                    {task.status === "draft" && (
                        <div className="btn-group mb-3" role="group">
                            <button className="btn btn-success" onClick={handleAccept}>
                                accept
                            </button>
                            <button className="btn btn-danger" onClick={handleReject}>
                                reject
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

import Markdown from "react-markdown";
import remarkGfm from 'remark-gfm'
import axios from "axios";
import {useState} from "react";
import {Modal} from "./Modal";


const STATUS_CLASSES = {
    draft: "badge text-bg-secondary",
    accepted: "badge text-bg-primary",
    rejected: "badge text-bg-danger",
    merged: "badge text-bg-light",
};

export const TaskCard = ({planId, task, onTaskSelectChanged}) => {
    const [localTask, setLocalTask] = useState(task)
    const [refineText, setRefineText] = useState('');
    const [taskUpdates, setTaskUpdates] = useState({});

    const handleAccept = async () => {
        await axios.post(`http://192.168.0.89:3001/api/v1/plans/${planId}/tasks/${task.id}/accept`);

        setLocalTask({...localTask, status: "accepted"});
    };

    const handleReject = async () => {
        await axios.post(`http://192.168.0.89:3001/api/v1/plans/${planId}/tasks/${task.id}/reject`);

        setLocalTask({...localTask, status: "rejected"});
    };

    const handleRefine = async () => {
        const refineResponse = await axios.post(`http://192.168.0.89:3001/api/v1/plans/${planId}/tasks/${task.id}/refine`, {
            prompt: refineText,
        });

        setLocalTask({...localTask, ...refineResponse.data});
        setRefineText('');
        setTaskUpdates({})
    };

    const [showEditModal, setShowEditModal] = useState(false);


    if (!localTask || localTask.status === "rejected") {
        console.log(task)
        return <></>;
    }


    return (
        <div className="card col-auto bg-dark text-white border border-secondary" style={{width: '100%'}}>
            <Modal show={showEditModal} setShow={setShowEditModal} title={'Edit task'}
                   onClose={() => setShowEditModal(false)}>
                <label htmlFor="taskInputName">Task Name</label>
                <input
                    type="text"
                    className="form-control"
                    value={taskUpdates.name || localTask.name}
                    onChange={(e) => setTaskUpdates({...taskUpdates, name: e.target.value})}
                />
                <label htmlFor="taskInputDescription">Task Description</label>
                <textarea
                    className="form-control"
                    rows="10"
                    value={taskUpdates.description || localTask.description}
                    onChange={(e) => setTaskUpdates({...taskUpdates, description: e.target.value})}
                />
                <p>
                    <button className="btn btn-primary" onClick={() => setShowEditModal(false)}>Save</button>
                </p>

                {localTask.status === "draft" && (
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
                                Refine
                            </button>
                        </div>
                    </>
                )}


            </Modal>
            <div className="card-body d-flex align-items-center justify-content-between">
                <div className="form-check d-flex align-items-center">
                    <div>
                        <h6 className="mb-1">
                            <span className={`badge ${STATUS_CLASSES[localTask.status]}`}>{localTask.status}</span>{" "}
                            {localTask.name}
                        </h6>
                        <Markdown remarkPlugins={[remarkGfm]}>{localTask.description}</Markdown>
                        {/*<small className="text-muted">Срок: 24 апр · Приоритет: высокий</small>*/}
                    </div>
                </div>
                <div className="ms-3 d-flex gap-2">
                    {localTask.status === "draft" && (
                        <>
                            <button className="btn btn-info" onClick={() => setShowEditModal(true)}>✏️</button>
                            <button className="btn btn-sm btn-success" onClick={handleAccept}>✔️</button>
                            <button className="btn btn-sm btn-danger" onClick={handleReject}>✖️</button>
                            <div className="col-auto">
                                <input
                                    type="checkbox" className="btn-check"
                                    id={`selected-${planId}-${task.id}`}
                                    autoComplete="off" onChange={(event) => onTaskSelectChanged(event.target.checked, task.id)}/>
                                <label className="btn btn-outline-primary" htmlFor={`selected-${planId}-${task.id}`}>select</label>
                            </div>

                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

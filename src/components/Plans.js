import {useState} from "react";
import axios from "axios";
import {PlanBlock} from "./PlanBlock";

const DEMO_PROMPT = 'Создай 10 задач и назови их по порядку номерами';

export const Plans = async () => {
    const [plan, setPlan] = useState({ tasks: [] });
    const [prompt, setPrompt] = useState(DEMO_PROMPT);

    const handleGenerate = async () => {
        const response = await axios
            .post('http://192.168.0.89:3001/api/v1/plans/generate', {prompt});

        setPlan(response.data);
    }

    return (
        <div style={{width: '100%', padding: '10%'}}>
            <h1 style={{textAlign: "center"}}>Generate you tasks</h1>
            <br/>
            <textarea value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      style={{width: '50%', marginLeft: '25%', minHeight: "100px", fontSize: '1.2em'}}>...</textarea>
            <br/>
            <button className="btn btn-primary" onClick={handleGenerate} style={{marginLeft: '50%', marginTop: '10px'}}>generate</button>
            <PlanBlock plan={plan} tasks={plan.tasks}/>

        </div>
    );
};

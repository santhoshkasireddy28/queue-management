import { useState } from "react";
import {FaUserPlus} from "react-icons/fa"
export default function QueueForms({onAdd}){
    const [name, setName] = useState("");
    const [service, setService] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        //validations
        if(!name.trim() || ! service.trim()) return;
        onAdd({name, service});
        setName("");
        setService("");
        };
    return (
        <>
        <form className="queue-form" onSubmit={handleSubmit}> 
            <div className="form-group"> 
            <input
                type="text"
                placeholder="Customer Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
</div>
<div className="form-group mt-4">
<select value={service} onChange={(e) => setService(e.target.value)}>
<option value="">Select Service</option>
<option value="Consultant">Consultant</option>
<option value="Payment">Payment</option>
<option value="Service">Service</option>
</select>
</div>
<div className="form-group">
   <button type="submit"><FaUserPlus /> Add to Queue</button>
</div>
        </form>
        </>
    );
}
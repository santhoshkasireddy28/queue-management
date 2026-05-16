import "./App.css";
import { useState } from "react";
import QueueForms from "./components/QueueForms.jsx";
import QueueList from "./components/QueueList.jsx";

export default function App(){
  const [queue, setQueue] = useState([]);
  const addToQueue = (customer) => {
   setQueue([...queue, {...customer, id: Date.now(), status: "waiting"}]);
  };
  const updateQueue = (id, newStatus) => {
    setQueue(queue.map((customer) => customer.id === id ? {...customer, status: newStatus} : customer));
  };
  const removeFromQueue = (id) => {
    setQueue(queue.filter(customer => customer.id !== id));
  };
  return (
    <div className="app">
      <header>   
        <h1>Queue Management Application</h1>
        <p>Manage your queues efficiently with our intuitive application.</p>
      </header>
      <main>
        <QueueForms onAdd={addToQueue} />
        <QueueList queue={queue} onUpdate={updateQueue} onRemove={removeFromQueue} />
      </main>

    </div>
  );
}
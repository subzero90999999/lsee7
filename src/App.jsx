import { useEffect, useState } from 'react';
import './App.css'
import ListTask from './components/ListTask'
import axios from 'axios';
import CreateList from './components/CreateList';
import { Toaster } from 'react-hot-toast'; // Импортируем контейнер для уведомлений

function App() {
  const [tasks, setTasks] = useState([]);

  const getTask = () => {
    axios.get('http://localhost:5000/tasks')
      .then(({ data }) => setTasks(data))
      .catch((e) => console.log(e))
  }

  useEffect(() => {
    getTask();
  }, []);

  return (
    <div className='w-full h-screen flex justify-center items-center'>
      <Toaster position="top-center" /> {/* Место для появления тостов */}
      <div className='w-183.75 text-white'>
        <CreateList getTask={getTask} />
        {/* Передаем getTask сюда тоже! */}
        <ListTask data={tasks} getTask={getTask} /> 
      </div>
    </div>
  )
}

export default App;
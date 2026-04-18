import { useState } from 'react';
import axios from 'axios';
import trash from '../assets/Trash.svg';
import toast from 'react-hot-toast';

export default function ListTask({ data, getTask }) {
  // Состояния для редактирования
  const [editId, setEditId] = useState(null); // ID задачи, которую правим
  const [editText, setEditText] = useState(''); // Временный текст для правки

  const deleteTask = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`)
      .then(() => {
        getTask();
        toast.success('Задача удалена');
      })
      .catch((e) => console.log(e))
  }

  const changeStatus = (id, newData) => {
    axios.patch(`http://localhost:5000/tasks/${id}`, newData)
      .then(() => getTask())
      .catch((e) => console.log(e))
  }

  // Функция для сохранения отредактированного текста
  const saveEdit = (id) => {
    if (!editText.trim()) {
      toast.error('Текст не может быть пустым');
      return;
    }
    axios.patch(`http://localhost:5000/tasks/${id}`, { task: editText })
      .then(() => {
        setEditId(null);
        getTask();
        toast.success('Обновлено');
      })
      .catch(() => toast.error('Ошибка обновления'));
  }

  return (
    <ul className="flex flex-col gap-6">
      {data?.map((task) => (
        <li key={task.id} className="flex justify-between items-center border border-white bg-[#c4baba64] backdrop-blur-sm px-[33px] py-[10px] rounded-[85px]">
          
          <div className="flex-1 mr-4">
            {editId === task.id ? (
              <input 
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="bg-transparent border-b border-white outline-none w-full text-white"
                autoFocus
              />
            ) : (
              <p className={task.complete ? 'line-through opacity-50' : ''}>{task.task}</p>
            )}
          </div>

          <div className='flex gap-4 items-center'>
            {/* Кнопка редактирования/сохранения */}
            {editId === task.id ? (
              <button onClick={() => saveEdit(task.id)} className="text-xs border border-green-400 px-2 py-1 rounded-md">OK</button>
            ) : (
              <button 
                onClick={() => {
                  setEditId(task.id);
                  setEditText(task.task);
                }} 
                className="text-[10px] border border-white/50 px-2 py-1 rounded-md hover:bg-white/20"
              >
                EDIT
              </button>
            )}

            <button 
              onClick={() => changeStatus(task.id, { complete: !task.complete })} 
              className='border border-white rounded-[50%] w-[25px] h-[25px] transition-colors' 
              style={{ backgroundColor: task.complete ? '#fff' : 'transparent' }}
            ></button>
            
            <button onClick={() => deleteTask(task.id)} className="hover:scale-110 transition-transform">
              <img src={trash} alt="trashIcon" className="w-5 h-5" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}
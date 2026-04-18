import { useRef } from 'react';
import plus from '../assets/Plus.svg';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function CreateList({ getTask }) {
  // Используем useRef вместо useState
  const inputRef = useRef(null);

  const createTask = () => {
    const text = inputRef.current.value.trim(); // Получаем значение напрямую из DOM

    // Проверка на пустоту
    if (!text) {
      toast.error('Поле не может быть пустым!');
      return;
    }

    axios.post('http://localhost:5000/tasks', { task: text, complete: false })
      .then(() => {
        getTask();
        inputRef.current.value = ''; // Очищаем поле после создания
        toast.success('Задача добавлена');
      })
      .catch((e) => {
        console.log(e);
        toast.error('Ошибка при создании');
      })
  }

  return (
    <div className='flex justify-between gap-15 mb-[74px]'>
      <input
        ref={inputRef} // Привязываем ref
        type="text"
        placeholder="Добавить задачу..."
        className='w-full border border-white bg-[#c4baba64] backdrop-blur-sm px-[33px] pt-[10px] pb-[18px] rounded-[7px] outline-none placeholder:text-gray-300'
      />
      <button onClick={createTask} className='w-[55px] h-[50px] border border-white rounded-[85px] active:scale-95 transition-transform'>
        <img src={plus} alt="plusIcon" className='w-full h-full object-contain' />
      </button>
    </div>
  )
}
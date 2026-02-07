import React from 'react';
import '../assets/css/todolist.css' ;
import {useState} from 'react';

const TodoList = () => {
    const [todo, setTodo] = useState('');

    const [list, setList] = useState([
        {
            id: 1,
            deskripsi: 'Belajar ReactJs',
        },
    ]);

    const [editId, setEditId] = useState(null);

    const [editText, setEditText] = useState('');

    const addTodoHandler = () => {
        if (todo.trim() === '') return; //validasi input kosong

        const data = {
            id: list.length > 0 ? Math.max(...list.map(item => item.id)) + 1 : 1,
            deskripsi: todo,
        };

        setList([...list, data]); 

        setTodo('');
    };

    const deleteTodoHandler = (id) => {
        const filteredList = list.filter((item) => item.id !== id);
        setList(filteredList);
    };

    const startEditHandler = (id, currentText) => {
        setEditId(id);
        setEditText(currentText);
    };

    const updateTodoHandler = (id) => {
        if (editText.trim() === '') return;

        const updatedList = list.map((item) =>
        item.id === id ? { ... item, deskripsi: editText} : item
        );

        setList(updatedList);
        setEditId(null);
        setEditText('');
    };

    const cancelEditHandler = () => {
        setEditId(null);
        setEditText('');
    };

    return (
        <div class="card todo-section">
            <h3>My Tasks</h3>

            <div class="input-group">
                <input 
                    type="text" 
                    placeholder="Tulis tugas baru..." 
                    value={todo}
                    onChange={(e) => setTodo(e.target.value)}    
                /> 
                <button className="btn btn-primary" onClick={addTodoHandler}>
                    Add
                </button>
            </div>

            <ul id="todo-list" className="todo-list">
                {list.map((element, index) => {
                    return (
                        <li key = {element.id}>
                            <span>
                                <b> {index + 1}</b> {element.deskripsi}
                                </span>
                                <button 
                                    className="btn btn-primary" 
                                    onClick={() => deleteTodoHandler(element.id)}
                                >
                                    Delete
                                </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default TodoList

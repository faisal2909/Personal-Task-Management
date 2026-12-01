// src/components/TaskForm.jsx
import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onAddTask(input.trim());
            setInput('');
        }
    };

    return (
        <>
            <form className="task-form" onSubmit={handleSubmit}>
                <div className="input-group">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Apa yang perlu dilakukan?"
                        className="task-input"
                        maxLength={100}
                    />
                    <button type="submit" className="add-btn">
                        Tambah Tugas
                    </button>
                </div>
                <small className="char-count">
                    {input.length}/100 karakter
                </small>
            </form>
        </>
    );
}

export default TaskForm;
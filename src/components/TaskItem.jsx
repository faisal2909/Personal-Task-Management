import { useState } from 'react';

function TaskItem({ task, onToggle, onDelete, onEdit, }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);

    const handleEdit = () => {
        if (editText.trim()) {
            onEdit(task.id, editText.trim());
            setIsEditing(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleEdit();
        if (e.key === 'Escape') {
            setEditText(task.text);
            setIsEditing(false);
        }
    };

    return (
        <>
            <div className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className='task-content'>
                    <input
                        type='checkbox'
                        checked={task.completed}
                        onChange={() => onToggle(task.id)}
                        className='task-checkbox'
                    />

                    {isEditing ? (
                        <input
                            type='text'
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onBlur={handleEdit}
                            onKeyDown={handleKeyPress}
                            className='edit-input'
                            autoFocus
                        />
                    ) : (
                        <span className='task-text' onDoubleClick={() => setIsEditing(true)}>
                            {task.text}
                        </span>
                    )}

                    <span className='task-date'>
                        {new Date(task.createdAt).toLocaleDateString('id-ID')}
                    </span>
                </div>

                <div className='task-actions'>
                    <button
                        onClick={() => setIsEditing(isEditing)}
                        className='edit-btn'
                        title='Edit'
                    >
                        Edit
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className='delete-btn'
                        title='Hapus'
                    >
                        Hapus
                    </button>
                </div>
            </div>
        </>
    )
}

export default TaskItem;
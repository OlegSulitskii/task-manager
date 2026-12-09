import { useState, type SubmitEvent } from "react";

type TaskFormProps = {
    onAddTask: (title: string) => void;
}

const TaskForm = ({
    onAddTask
}: TaskFormProps) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimTitle = title.trim();

        if (trimTitle.length > 0) {
            onAddTask(trimTitle);
            setTitle('');
        }
    }
    
    return(
        <form onSubmit={handleSubmit}>
            <input
                id="new-task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-label="Название новой задачи"
            />
            <button type="submit">
                Добавить задачу
            </button>
        </form>
    );
}

export default TaskForm;
import { useState, type SubmitEvent } from "react";
import styles from './TaskForm.module.scss';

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
        <form
            className={styles.form}
            onSubmit={handleSubmit}
        >
            <input
                className={styles.input}
                id="new-task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                aria-label="Название новой задачи"
            />
            <button
                className={styles.button}
                type="submit"
            >
                Добавить задачу
            </button>
        </form>
    );
}

export default TaskForm;
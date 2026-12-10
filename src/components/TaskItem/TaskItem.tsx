import { useState, type FocusEvent, type SubmitEvent } from "react";
import type { Task } from "../../types/Task";

import styles from './TaskItem.module.scss';


type TaskItemProps = {
    task: Task;
    handleDelete: (id: string) => void;
    handleChangeStatus: (id: string) => void;
    onChangeTitle: (title: string, id: string) => void;
}

const TaskItem = ({
    task,
    handleDelete,
    handleChangeStatus,
    onChangeTitle
}: TaskItemProps) => {
    const {
        id,
        title,
        completed
    } = task;

    const [value, setValue] = useState<string>(title);

    const handleChangeTitle = (event: SubmitEvent<HTMLFormElement>): void => {
        event.preventDefault();      
        const trimValue = value.trim();

        if (trimValue.length > 0) {
            onChangeTitle(trimValue, id);
        } else {
            setValue(title);
        }
    }

    const handleStopChange = () => {
        setValue(title);
    }

    const handleOnBlur = (event: FocusEvent<HTMLFormElement>): void => {
        if(!event.currentTarget.contains(event.relatedTarget)) {
            handleStopChange();        
        }
    }

    return(
        <li className={styles.item}>
            <input
                type="checkbox"
                checked={completed}
                onChange={() => handleChangeStatus(id)}
                aria-label={`Задача "${title}" - ${completed ? '': 'не '}выполнена`}
                title="Отметить статус задачи"
            />

            <form
                className={styles.taskForm}
                onSubmit={handleChangeTitle}
                onBlur={handleOnBlur}
            >
                <input
                    className={completed ? `${styles.taskInput} ${styles.taskInputCopmleted}` : styles.taskInput}
                    id={`change-task-title-${id}`}
                    type="text"
                    placeholder="изменить название задачи?"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    aria-label={`Изменить название задачи - "${title}"?`}
                    disabled={completed}
                />

                <button
                    className={styles.saveChangeBtn}
                    type="submit"
                    title="Соханить изменения"
                    aria-label="Соханить изменения"
                    disabled={completed}
                >
                    &#x2713;
                </button>

                <button
                    className={styles.stopChangeBtn}
                    type="button"
                    title="Отменить изменения"
                    aria-label="Отменить изменения"
                    onClick={handleStopChange}
                    disabled={completed}
                >
                    &#x2298;
                </button>
            </form>
            

            <button
            type="button"
                className={styles.deleteBtn}
                aria-label="Удалить задачу"
                onClick={() => handleDelete(id)}
            >
                Удалить задачу
            </button>
        </li>
    );
}

export default TaskItem;
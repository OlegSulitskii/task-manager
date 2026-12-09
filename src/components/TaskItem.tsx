import { useState, type FocusEvent, type SubmitEvent } from "react";
import type { Task } from "../types/Task";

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
        <li>
            <input
                type="checkbox"
                checked={completed}
                onChange={() => handleChangeStatus(id)}
                aria-label={`Задача "${title}" - ${completed ? '': 'не '}выполнена`}
            />

            <form
                onSubmit={handleChangeTitle}
                onBlur={handleOnBlur}
            >
                <input
                    id={`change-task-title-${id}`}
                    type="text"
                    placeholder="изменить название задачи?"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    aria-label={`Изменить название задачи - "${title}"?`}
                />

                <button type="submit">
                    сохранить изменения
                </button>

                <button
                    type="button"
                    onClick={handleStopChange}
                >
                    отменить изменения
                </button>
            </form>
            

            <button onClick={() => handleDelete(id)}>
                удалить задачу
            </button>
        </li>
    );
}

export default TaskItem;
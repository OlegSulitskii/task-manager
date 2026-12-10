import type { Task } from "../../types/Task";
import TaskItem from "../TaskItem/TaskItem";

import styles from './TaskList.module.scss';


type TaskListProps = {
    tasks: Task[];
    handleDelete: (id: string) => void;
    handleChangeStatus: (id: string) => void;
    onChangeTitle: (title: string, id: string) => void;
}

const TaskList = ({
    tasks,
    handleDelete,
    handleChangeStatus,
    onChangeTitle
    
}: TaskListProps) => {

    if (tasks.length > 0){
        return(
            <ul className={styles.list}>
                {tasks.map(task =>
                    <TaskItem
                        key={task.id}
                        task={task}
                        handleDelete={handleDelete}
                        handleChangeStatus={handleChangeStatus}
                        onChangeTitle={onChangeTitle}
                    />
                )}
            </ul>
        );
    } 

    return(
        <p>Список задач пуст</p>
    );
}

export default TaskList;
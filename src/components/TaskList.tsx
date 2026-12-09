import type { Task } from "../types/Task";
import TaskItem from "./TaskItem";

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
            <ul>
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
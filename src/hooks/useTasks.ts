import { useEffect, useState } from "react";
import type { Task } from "../types/Task";


const reserveTasks: Task[] = [
    { id: crypto.randomUUID(), title: 'Погладить собаку', completed: false },
    { id: crypto.randomUUID(), title: 'Погладить другую собаку', completed: false },
    { id: crypto.randomUUID(), title: 'Погладить улитку', completed: true }
]

const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const getTasks = localStorage.getItem('tasks');
    
        if (getTasks) {
            try {
                const response = JSON.parse(getTasks);
        
                if (Array.isArray(response)
                    && response.every(task =>
                        typeof task === 'object'
                        && task !== null
                        && typeof task.id === 'string'
                        && typeof task.title === 'string'
                        && typeof task.completed === 'boolean'
                    )
                ) {
                    return response;
                } else {
                    throw new Error('данные не являются массивом или не соответствуют формату');
                }
            } catch(error) {
                console.error(error);
                return reserveTasks;
            } 
        } return reserveTasks;
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const handleAddTask = (title: string) => {
        setTasks(prev => [
            ...prev, {
                id: crypto.randomUUID(),
                title,
                completed: false
            }
        ]);
    }

    const handleDeleteTask = (id: string) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    }

    const handleChangeStatusTask = (id: string) => {
        setTasks(prev =>
            prev.map(
                task => task.id === id
                ? { ...task, completed: !task.completed }
                : task
            )
        );
    }

    const onChangeTitleTask = (title: string, id: string) => {
        setTasks(prev => 
            prev.map(
                task => task.id === id
                ? { ...task, title }
                : task
            )
        );
    }

    return {
        tasks,
        handleAddTask,
        handleDeleteTask,
        handleChangeStatusTask,
        onChangeTitleTask
    };
}

export default useTasks;
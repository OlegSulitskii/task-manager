import useTasks from "./hooks/useTasks";

import TaskForm from "./components/TaskForm/TaskForm";
import TaskList from "./components/TaskList/TaskList";

import styles from './App.module.scss';

function App() {
  const {
    tasks,
    handleAddTask,
    handleDeleteTask,
    handleChangeStatusTask,
    onChangeTitleTask
  } = useTasks();

  return (
    <div className={styles.app}>
      <h1>Таск менеджер</h1>
      <TaskForm onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        handleDelete={handleDeleteTask}
        handleChangeStatus={handleChangeStatusTask}
        onChangeTitle={onChangeTitleTask}
      />
    </div>
  )
}

export default App;

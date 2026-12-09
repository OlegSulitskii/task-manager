import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import useTasks from "./hooks/useTasks";


function App() {
  const {
    tasks,
    handleAddTask,
    handleDeleteTask,
    handleChangeStatusTask,
    onChangeTitleTask
  } = useTasks();

  return (
    <>
      <h1>Таск менеджер</h1>
      <TaskForm onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        handleDelete={handleDeleteTask}
        handleChangeStatus={handleChangeStatusTask}
        onChangeTitle={onChangeTitleTask}
      />
    </>
  )
}

export default App;

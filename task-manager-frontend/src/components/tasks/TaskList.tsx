import type { TaskResponse } from "../../types";
import TaskItem from "./TaskItem";

interface TaskListProps {
  tasks: TaskResponse[];
  onTasksChange: () => void;
}

const TaskList = ({ tasks, onTasksChange }: TaskListProps) => {
  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onTaskChange={onTasksChange} />
      ))}
    </div>
  );
};

export default TaskList;

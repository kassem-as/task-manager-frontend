import { useState } from "react";
import type { TaskResponse } from "../../types";
import { taskService } from "../../services/taskService";
import { Check, Edit, Trash2 } from "lucide-react";
import EditTaskModal from "./EditTaskModal";
import toast from "react-hot-toast";

interface TaskItemProps {
  task: TaskResponse;
  onTaskChange: () => void;
}

const TaskItem = ({ task, onTaskChange }: TaskItemProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Task als completed/uncompleted markieren
  const handleToggleComplete = async () => {
    try {
      await taskService.updateTask(task.id, {
        title: task.title,
        description: task.description,
        completed: !task.completed,
        categoryId: null,
      });
      toast.success(
        task.completed
          ? "Task als aktiv markiert"
          : "Task als erledigt markiert"
      );
      onTaskChange(); // Liste neu laden
    } catch (error) {
      toast.error("Fehler beim Aktualisieren");
      console.error("Fehler beim Updaten:", error);
    }
  };

  // Task löschen
  const handleDelete = async () => {
    if (!window.confirm("Task wirklich löschen?")) return;

    try {
      setIsDeleting(true);
      await taskService.deleteTask(task.id);
      toast.success("Task erfolgreich gelöscht");
      onTaskChange(); // Liste neu laden
    } catch (error) {
      toast.error("Fehler beim Löschen");
      console.error("Fehler beim löschen:", error);
      setIsDeleting(false);
    }
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border p-4 transition-all ${
        task.completed ? "opacity-60" : ""
      } ${isDeleting ? "animate-pulse" : ""}`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={handleToggleComplete}
          className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
            task.completed
              ? "bg-primary-600 border-primary-600"
              : "border-gray-300 hover:border-primary-600"
          }`}
        >
          {task.completed && <Check size={16} className="text-white" />}
        </button>

        {/* Task Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`text-lg font-medium ${
              task.completed ? "line-through text-gray-500" : "text-gray-900"
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-600 mt-1">{task.description}</p>
          )}
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
            <span>
              {new Date(task.createdAt).toLocaleDateString("de-DE", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </span>
            {task.categoryName && (
              <>
                <span>•</span>
                <span className="px-2 py-0.5 bg-primary-100 text-primary-700 rounded">
                  {task.categoryName}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
            title="Bearbeiten"
          >
            <Edit size={18} />
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
            title="Löschen"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      <EditTaskModal
        isOpen={isEditModalOpen}
        task={task}
        onClose={() => setIsEditModalOpen(false)}
        onTaskUpdated={onTaskChange}
      />
    </div>
  );
};

export default TaskItem;

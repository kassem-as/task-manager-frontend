import { AxiosError } from "axios";
import { taskService } from "../../services/taskService";
import type { TaskRequest, TaskResponse } from "../../types";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { X } from "lucide-react";

interface EditTaskModalProps {
  isOpen: boolean;
  task: TaskResponse | null;
  onClose: () => void;
  onTaskUpdated: () => void;
}

// Validation Schema
const taskSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, "Title muss mindesten 3 Zeichen lang sein")
    .max(100, "Titel darf maximal 100 Zeichen lang sein")
    .required("Titel ist erforderlich"),
  description: Yup.string().max(
    500,
    "Beschreibung darf maximal 500 Zeichen lang sein"
  ),
});

const EditTaskModal = ({
  isOpen,
  task,
  onClose,
  onTaskUpdated,
}: EditTaskModalProps) => {
  if (!isOpen || !task) return null;

  const initialValues: TaskRequest = {
    title: task.title,
    description: task.description,
    completed: task.completed,
    categoryId: null,
  };

  const handleSubmit = async (values: TaskRequest) => {
    try {
      await taskService.updateTask(task.id, values);
      onTaskUpdated();
      onClose();
    } catch (error) {
      if (error instanceof AxiosError) {
        console.error("Fehler beim Updaten:", error.response?.data);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">
              Task bearbeiten
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Form */}
          <Formik
            initialValues={initialValues}
            validationSchema={taskSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-4">
                {/* Title Field */}
                <div>
                  <label
                    htmlFor="title"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Titel *
                  </label>
                  <Field
                    id="title"
                    name="title"
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <ErrorMessage
                    name="title"
                    component="div"
                    className="mt-1 text-sm text-red-600"
                  />
                </div>

                {/* Description Field */}
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Beschreibung
                  </label>
                  <Field
                    as="textarea"
                    id="description"
                    name="description"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  />
                  <ErrorMessage
                    name="description"
                    component="div"
                    className="mt-1 text-sm text-red-600"
                  />
                </div>

                {/* Completed Checkbox */}
                <div className="flex items-center">
                  <Field
                    id="completed"
                    name="completed"
                    type="checkbox"
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label
                    htmlFor="completed"
                    className="ml-2 text-sm text-gray-700"
                  >
                    Als erledigt markieren
                  </label>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Abbrechen
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Speichern..." : "Speichern"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default EditTaskModal;

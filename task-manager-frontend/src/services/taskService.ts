import type { TaskResponse, TaskRequest } from "../types";
import api from "./api";

// ============================================
// TASK SERVICE
// Alle Task-bezogenen API Calls
// ============================================




export const taskService = {
    // GET ALL TASKS
    getAllTasks: async (): Promise<TaskResponse[]> => {
        const response = await api.get<TaskResponse[]>('/tasks');
        return response.data;
    },

    // GET TASK BY ID
    getTaskById: async (id:number): Promise<TaskResponse> => {
        const response = await api.get<TaskResponse>(`/tasks/${id}`);
        return response.data;
    },

    // CREATE TASK
    createTask: async (task: TaskRequest): Promise<TaskResponse> => {
        const response = await api.post<TaskResponse>('/tasks', task);
        return response.data;
    },

    // UPDATE TASK
    updateTask: async (id: number, task: TaskRequest): Promise<TaskResponse> => {
        const response = await api.put<TaskResponse>(`/tasks/${id}`, task);
        return response.data;
    },

    // DELETE TASK
    deleteTask: async (id: number): Promise<void> => {
        await api.delete(`/tasks/${id}`);
    },

    // GET COMPLETED TASKS
    getCompletedTasks: async(): Promise<TaskResponse[]> => {
        const response = await api.get<TaskResponse[]>('/tasks/completed');
        return response.data;
    },

    // SEARCH TASKS
    searchTasks: async (keyword: string): Promise<TaskResponse[]> => {
        const response = await api.get<TaskResponse[]>('/tasks/search', {
            params: { keyword}
        });
        return response.data;
    }
}
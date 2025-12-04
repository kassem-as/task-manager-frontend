import type { CategoryRequest, CategoryResponse, TaskResponse } from "../types";
import api from "./api";

export const categoryService = {
    // GET ALL CATEGORIES
    getAllCategories: async(): Promise<CategoryResponse[]> => {
        const response =  await api.get<CategoryResponse[]>('/categories');
        return response.data
    },

    // GET CATEGORY BY ID
    getCategoryById: async (id: number): Promise<CategoryResponse> => {
        const response = await api.get<CategoryResponse>(`/categories/${id}`);
        return response.data;
    },

    // CREATE CATEGORY
    createCategory: async (category: CategoryRequest): Promise<CategoryResponse> => {
        const response = await api.post<CategoryResponse>('/categories', category);
        return response.data;
    },

    // UPDATE CATEGORY
    updateCategory: async (id: number, category:CategoryRequest): Promise<CategoryResponse> => {
        const response = await api.put<CategoryResponse>(`/categories/${id}`, category);
        return response.data;
    },

    // DELETE CATEGORY
    deleteCategory: async (id:number): Promise<void> => {
        await api.delete(`/categories/${id}`);
    },

    // GET TASKS BY CATEGORY
    getTasksByCategory: async (id: number): Promise<TaskResponse[]> => {
        const response =await api.get<TaskResponse[]>(`/categories/${id}/tasks`);
        return response.data;
    }

}
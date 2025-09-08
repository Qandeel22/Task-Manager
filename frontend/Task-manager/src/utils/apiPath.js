// utils/apiPaths.js
export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
    AUTH: {
        REGISTER: "/api/auth/register",
        LOGIN: "/api/auth/login",
        GET_PROFILE: "/api/auth/profile"
    },
    USERS: {
        GET_ALL_USERS: "/api/users/",
        GET_USER_BY_ID: (userId) => `/api/users/${userId}`, // Using :id 
        CREATE_USER: "/api/users",// create a new user(Admin only)
        UPDATE_USER: (userId)=> `/api/users/${userId}`,
        DELETE_USER: (userId)=> `/api/users/${userId}`
    },
    TASKS: {
        CREATE_TASK: "/api/tasks",
        GET_ALL_TASKS: "/api/tasks/",
        GET_TASK_BY_ID: (taskId)=> `/api/tasks/${taskId}`, // Using :id as a placeholder for dynamic task ID
        UPDATE_TASK: (taskId)=> `/api/tasks/${taskId}`,
        DELETE_TASK: (taskId)=> `/api/tasks/${taskId}`,
        UPDATE_TASK_STATUS: (taskId)=> `/api/tasks/${taskId}/status`,
        UPDATE_TODO_CHECKLIST: (taskId)=> `/api/tasks/${taskId}/todo`,
        GET_DASHBOARD_DATA: "/api/tasks/dashboard-data",
        GET_USER_DASHBOARD_DATA: "/api/tasks/user-dashboard-data",
    },
    REPORTS: {
        EXPORT_TASKS: "/api/reports/export/tasks", // Download all tasks as an Excel file
        EXPORT_USERS: "/api/reports/export/users" // Download user-task report
    },

    IMAGE: {
        UPLOAD_IMAGE: "/api/auth/upload-image"
    }
};
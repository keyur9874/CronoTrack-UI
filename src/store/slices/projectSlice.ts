import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Project, ProjectState } from "../../types";

// Mock data
const mockProjects: Project[] = [
  {
    id: "1",
    name: "E-Commerce Platform",
    description: "Modern e-commerce platform with React and Node.js",
    startDate: "2024-01-01",
    status: "active",
    totalHours: 2400,
    completionPercentage: 75,
    teamMembers: [
      {
        userId: "1",
        user: {
          id: "1",
          name: "John Doe",
          email: "john@company.com",
          role: "admin",
          department: "Engineering",
          joinDate: "2023-01-15",
        },
        role: "admin",
        joinDate: "2024-01-01",
        hoursLogged: 320,
      },
      {
        userId: "2",
        user: {
          id: "2",
          name: "Jane Smith",
          email: "jane@company.com",
          role: "lead",
          department: "Engineering",
          joinDate: "2023-03-10",
        },
        role: "lead",
        joinDate: "2024-01-01",
        hoursLogged: 280,
      },
    ],
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "Cross-platform mobile application using React Native",
    startDate: "2024-02-15",
    status: "active",
    totalHours: 1800,
    completionPercentage: 60,
    teamMembers: [
      {
        userId: "1",
        user: {
          id: "1",
          name: "John Doe",
          email: "john@company.com",
          role: "admin",
          department: "Engineering",
          joinDate: "2023-01-15",
        },
        role: "member",
        joinDate: "2024-02-15",
        hoursLogged: 240,
      },
    ],
  },
];

export const fetchProjects = createAsyncThunk(
  "project/fetchProjects",
  async () => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    return mockProjects;
  }
);

export const fetchProject = createAsyncThunk(
  "project/fetchProject",
  async (projectId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProjects.find((p) => p.id === projectId) || null;
  }
);

const initialState: ProjectState = {
  projects: [],
  currentProject: null,
  loading: false,
  error: null,
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    clearCurrentProject: (state) => {
      state.currentProject = null;
    },
    updateProject: (state, action: PayloadAction<Partial<Project>>) => {
      if (state.currentProject) {
        state.currentProject = { ...state.currentProject, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch projects";
      })
      .addCase(fetchProject.fulfilled, (state, action) => {
        state.currentProject = action.payload;
      });
  },
});

export const { clearCurrentProject, updateProject } = projectSlice.actions;
export default projectSlice.reducer;

import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { TimesheetEntry, TimesheetState } from "../../types";
import dayjs from "dayjs";

// Mock timesheet data
const mockEntries: TimesheetEntry[] = [
  {
    id: "1",
    userId: "1",
    projectId: "1",
    date: dayjs().format("YYYY-MM-DD"),
    hours: 8,
    description: "Implemented user authentication system",
    category: "productive",
    status: "approved",
    submittedAt: dayjs().subtract(1, "day").toISOString(),
    approvedBy: "2",
    approvedAt: dayjs().toISOString(),
  },
  {
    id: "2",
    userId: "1",
    projectId: "1",
    date: dayjs().subtract(1, "day").format("YYYY-MM-DD"),
    hours: 7.5,
    description: "Code review and bug fixes",
    category: "productive",
    status: "approved",
    submittedAt: dayjs().subtract(2, "day").toISOString(),
    approvedBy: "2",
    approvedAt: dayjs().subtract(1, "day").toISOString(),
  },
  {
    id: "3",
    userId: "1",
    projectId: "2",
    date: dayjs().subtract(2, "day").format("YYYY-MM-DD"),
    hours: 6,
    description: "Team meeting and planning session",
    category: "meeting",
    status: "pending",
    submittedAt: dayjs().subtract(1, "day").toISOString(),
  },
];

export const fetchTimesheetEntries = createAsyncThunk(
  "timesheet/fetchEntries",
  async ({
    projectId,
    userId,
    week,
  }: {
    projectId?: string;
    userId?: string;
    week?: string;
  }) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    let entries = mockEntries;

    if (projectId) {
      entries = entries.filter((entry) => entry.projectId === projectId);
    }
    if (userId) {
      entries = entries.filter((entry) => entry.userId === userId);
    }

    return entries;
  }
);

export const submitTimesheetEntry = createAsyncThunk(
  "timesheet/submitEntry",
  async (entry: Omit<TimesheetEntry, "id" | "submittedAt" | "status">) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const newEntry: TimesheetEntry = {
      ...entry,
      id: Date.now().toString(),
      status: "pending",
      submittedAt: new Date().toISOString(),
    };

    return newEntry;
  }
);

const initialState: TimesheetState = {
  entries: [],
  loading: false,
  error: null,
  currentWeek: dayjs().startOf("week").format("YYYY-MM-DD"),
};

const timesheetSlice = createSlice({
  name: "timesheet",
  initialState,
  reducers: {
    setCurrentWeek: (state, action: PayloadAction<string>) => {
      state.currentWeek = action.payload;
    },
    updateEntry: (state, action: PayloadAction<TimesheetEntry>) => {
      const index = state.entries.findIndex(
        (entry) => entry.id === action.payload.id
      );
      if (index !== -1) {
        state.entries[index] = action.payload;
      }
    },
    deleteEntry: (state, action: PayloadAction<string>) => {
      state.entries = state.entries.filter(
        (entry) => entry.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTimesheetEntries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTimesheetEntries.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchTimesheetEntries.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.error.message || "Failed to fetch timesheet entries";
      })
      .addCase(submitTimesheetEntry.fulfilled, (state, action) => {
        state.entries.push(action.payload);
      });
  },
});

export const { setCurrentWeek, updateEntry, deleteEntry } =
  timesheetSlice.actions;
export default timesheetSlice.reducer;

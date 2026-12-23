import { configureStore } from "@reduxjs/toolkit";

import paginationSlice from "./PaginationSlice";
import courseSlice from "./CourseSlice";
import courseFilterSlice from "./CourseFilterSlice";
import courseSortSlice from "./CourseSortSlice";
import dashboardFilterSlice from "./PanelDashboardSlice";
import dashboardPaginationSlice from "./DashboardPaginationSlice";
import profileIInfoSlice from "./ProfileInfoSlice";
import currentSlice from "./CurrentContentSlice";
import compareSlice from "./CompareSlice";
import eventFilterSlice  from './EventFilterSlice'

export const store = configureStore({
    reducer: {
        pagination: paginationSlice,
        courses: courseSlice,
        courseFilter: courseFilterSlice,
        courseSort: courseSortSlice,
        dashboardFilter: dashboardFilterSlice,
        dashboardPagination: dashboardPaginationSlice,
        profileInfo: profileIInfoSlice,
        currentSlice: currentSlice,
        compare: compareSlice,
        eventFilter: eventFilterSlice
    }
});
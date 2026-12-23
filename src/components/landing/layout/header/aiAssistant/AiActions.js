import {
  getCoursesList,
  getCoursesListLevel,
} from "../../../../../services/api/get-data/CoursesList";
import {
  getNewsCategoryList,
  getNewsFilterPage,
} from "../../../../../services/api/get-data/GetNews";

export const handleSearchCourses = async (args) => {
  const levelResponse = await getCoursesListLevel();

  const levels = levelResponse;

  const level = args.level
    ? levels.find((level) =>
        level.levelName.toLowerCase().includes(args.level.toLowerCase()),
      )
    : null;

  const params = {
    RowsOfPage: 100,
    PageNumber: 1,
    CostDown: args?.minPrice || undefined,
    CostUp: args?.maxPrice || undefined,
    courseLevelId: level?.id || undefined,
    StartDate: args?.startDate || undefined,
    EndDate: args?.endDate || undefined,
  };

  const data = await getCoursesList(params);

  return data.courseFilterDtos.map((course) => ({
    id: course.courseId,
    title: course.title,
    description: course.miniDescribe,
    technology: course.technologyList,
    level: course.levelName,
    price: course.cost,
    startDate: course.startTime,
    endDate: course.endTime,
    teacher: course.teacherName,
    status: course.statusName,
    capacity: course.capacity,
    currentRegistrants: course.currentRegistrants,
  }));
};

export const handleSearchNews = async (args) => {
  const categoryResponse = await getNewsCategoryList();

  const categories = categoryResponse;

  console.log("categories data:", categories);

  const category = args?.category
    ? categories.find((category) =>
        category.categoryName
          .toLowerCase()
          .includes(args.category.toLowerCase()),
      )
    : null;

  const params = {
    RowsOfPage: 100,
    PageNumber: 1,
    Query: args?.query || undefined,
    NewsCategoryId: category?.id || undefined,
  };

  const data = await getNewsFilterPage(params);

  return data.news.map((news) => ({
    id: news.id,
    title: news.title,
    summary: news.miniDescribe,
    keywords: news.keyword,
    category: news.newsCatregoryName,
    publishDate: news.insertDate,
    views: news.currentView,
  }));
};

export const handleNavigate = ({ page, courseId, newsId }, navigate, token) => {
  const isAuth = page.includes("auth");
  const isPanel = page.includes("panel");

  if (page === "/courses" && courseId) {
    navigate(`/courses/${courseId}`);
    return {
      success: true,
      message: "Navigated to course details",
    };
  }

  if (page === "/news" && newsId) {
    navigate(`/news/${newsId}`);
    return {
      success: true,
      message: "Navigated to news details",
    };
  }

  if (isAuth && token) {
    navigate(page);
    return {
      success: false,
      message: "User is logged in already",
    };
  } else if (isPanel && !token) {
    navigate(page);
    return {
      success: false,
      message: "User needs to login to access the panel",
    };
  }

  navigate(page);
  return {
    success: true,
    message: "Navigation completed successfully",
  };
};

export const handleGoBack = (navHistoryRef, navigate) => {
  const history = navHistoryRef.current;

  if (history.length <= 1) {
    return {
      success: false,
      message: "صفحه قبلی ای برای برگشت وجود ندارد",
    };
  }

  history.pop();
  const previousPath = history.at(-1);

  navigate(previousPath);

  return {
    success: true,
    message: "به صفحه قبلی برگشتیم",
  };
};
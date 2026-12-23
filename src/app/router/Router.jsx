import {
  createBrowserRouter,
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";
import { getItem } from "../../hooks/local-storage/Index";
import { RootLayout } from "../../components/RootLayout";
import { LoginPage } from "../../pages/auth/login/LoginPage";
import { HomePage } from "../../pages/home/HomePage";
import { AuthLayoutPage } from "../../pages/auth/AuthLayoutPage";
import { LoginVerification } from "../../components/auth/login/LoginVerification";
import { LandingLayoutPage } from "../../pages/landingLayout/LandingLayoutPage";
import { CoursesPage } from "../../pages/courses/CoursesPage";
import { RegisterStep01Page } from "../../pages/auth/register/RegisterStep01Page";
import { RegisterStep02Page } from "../../pages/auth/register/RegisterStep02Page";
import { RegisterStep03Page } from "../../pages/auth/register/RegisterStep03Page";
import { ForgetPassStep01page } from "../../pages/auth/forgetPass/ForgetPassStep01page";
import { ForgetPassStep02page } from "../../pages/auth/forgetPass/ForgetPassStep02page";
import { NotFoundPage } from "../../pages/notFound/NotFoundPage";
import { NewsDetailPage } from "../../pages/newsDetail/NewsDetailPage";
import { NewsPage } from "../../pages/news/NewsPage";
import { CoursesDetailPage } from "../../pages/coursesDetail/coursesDetailPage";
import { PanelLayoutPage } from "../../pages/panel/PanelLayoutPage";
import { PanelDashboardPage } from "../../pages/panel/dashboard/PanelDashboardPage";
import { PanelProfilePage } from "../../pages/panel/profile/PanelProfilePage";
import { PanelEditProfile } from "../../components/panel/profile/edit/PanelEditProfile";
import { PanelEditPicture } from "../../components/panel/profile/editPicture/PanelEditPicture";
import { PanelEditLocation } from "../../components/panel/profile/editLocation/PanelEditLocation";
import { PanelEditUserLinks } from "../../components/panel/profile/userLinks/PanelEditUserLinks";
import { PanelFavCoursesPage } from "../../pages/panel/myFavCourses/PanelFavCoursesPage";
import { PanelFavNewsPage } from "../../pages/panel/myFavNews/PanelFavNewsPage";
import { PanelSecurityPage } from "../../pages/panel/security/PanelSecurityPage";
import { AboutUsPage } from "../../pages/aboutUs/AboutUsPage";
import { ContactUsPage } from "../../pages/contactUs/ContactUsPage";
// import { MyCoursePage } from "../../pages/panel/MyCourse/MyCoursePage";
import {MyCoursePage} from "../../pages/panel/myCourse/MyCoursePage"
import { MyReserveCoursesPage } from "../../pages/panel/myReserveCourses/myReserveCoursesPage";
import { TeachersPage } from "../../pages/teachers/TeachersPage";
import { TeacherDetailPage } from "../../pages/teacherDetail/TeacherDetailPage";
import { ComparePage } from "../../pages/compare/ComparePage";
import { TicketsPage } from "../../pages/panel/tickets/TicketsPage";
import { TicketDetailsPage } from "../../pages/panel/tickets/TicketDetailsPage";
import { MyHomeworkPage } from "../../pages/panel/myHomework/myHomeworkPage";
import { EventsPage } from "../../pages/events/EventsPage";
import { EventsDetailPage } from "../../pages/eventsDetail/EventsDetailPage";
import { MyEventsPage } from "../../pages/panel/myEvents/MyEventsPage";
import { MyClassrooms } from "../../components/panel/myClassrooms/MyClassrooms";

const PrivateRoute = () => {
  useLocation();
  return getItem("token") ? <Outlet /> : <Navigate to="/auth" replace />;
};

const PublicOnlyRoute = () => {
    useLocation()
    const isAdding = sessionStorage.getItem("addingAccount")
    return getItem("token") && !isAdding ? <Navigate to="/" replace /> : <Outlet />
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <LandingLayoutPage />,
        children: [
          { path: "/", element: <HomePage /> },
          { path: "/courses", element: <CoursesPage /> },
          { path: "/courses/:id", element: <CoursesDetailPage /> },
          { path: "/news", element: <NewsPage /> },
          { path: "/news/:id", element: <NewsDetailPage /> },
          { path: "/teachers", element: <TeachersPage /> },
          { path: "/teachers/:id", element: <TeacherDetailPage /> },
          { path: "/compare", element: <ComparePage /> },
          { path: "/compare/:firstId/:secondId", element: <ComparePage /> },
          { path: "/aboutUs", element: <AboutUsPage /> },
          { path: "/contactUs", element: <ContactUsPage /> },
          { path: "/events", element: <EventsPage /> },
          { path: "/events/:id", element: <EventsDetailPage /> },
        ],
      },
      {
        element: <PublicOnlyRoute />,
        children: [
          {
            path: "/auth",
            element: <AuthLayoutPage />,
            children: [
              { path: "/auth", element: <LoginPage /> },
              { path: "/auth/loginVerification", element: <LoginVerification /> },
              { path: "/auth/register", element: <RegisterStep01Page /> },
              { path: "/auth/register/step02", element: <RegisterStep02Page /> },
              { path: "/auth/register/step03", element: <RegisterStep03Page /> },
              { path: "/auth/forgetPassword", element: <ForgetPassStep01page /> },
              {
                path: "/auth/forgetPassword/step02",
                element: <ForgetPassStep02page />,
              },
            ],
          },
        ],
      },
      {
        element: <PrivateRoute />,
        children: [
          {
            path: "/panel",
            element: <PanelLayoutPage />,
            children: [
              { path: "/panel/dashboard", element: <PanelDashboardPage /> },
              { path: "/panel/myFavCourses", element: <PanelFavCoursesPage /> },
              { path: "/panel/myFavNews", element: <PanelFavNewsPage /> },
              { path: "/panel/myCourses", element: <MyCoursePage /> },
              { path: "/panel/myHomework", element: <MyHomeworkPage /> },
              {
                path: "/panel/myReserveCourses",
                element: <MyReserveCoursesPage />,
              },
              {
                path: "/panel/profile",
                element: <PanelProfilePage />,
                children: [
                  {
                    path: "/panel/profile/editProfile",
                    element: <PanelEditProfile />,
                  },
                  {
                    path: "/panel/profile/profilePicture",
                    element: <PanelEditPicture />,
                  },
                  {
                    path: "/panel/profile/profileLocation",
                    element: <PanelEditLocation />,
                  },
                  {
                    path: "/panel/profile/profileLinks",
                    element: <PanelEditUserLinks />,
                  },
                ],
              },
              { path: "/panel/security", element: <PanelSecurityPage /> },
              {
                path: "/panel/tickets",
                element: <TicketsPage />,
              },
              {
                path: "/panel/tickets/:ticketId",
                element: <TicketDetailsPage />,
              },
              {
                path: "/panel/myEvents",
                element: <MyEventsPage />
              },
              {
                path: "/panel/myClassrooms",
                element: <MyClassrooms />
              },
            ],
          },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
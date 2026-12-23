import { Loading } from "../../../common/loading/Loading";
import { useTranslation } from "react-i18next";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg";
import editIcon from "../../../../assets/icons/panel/pencil-edit-01-stroke-rounded 1.svg";
import homeIconLight from "../../../../assets/icons/panel/home-svgrepo-comLight.svg";
import homeIconDark from "../../../../assets/icons/panel/home-svgrepo-comDark.svg";
import userIcon from "../../../../assets/icons/panel/user-circle-svgrepo-com.svg";
import { DarkModeBtn } from "../../../landing/layout/header/authAndDark/DarkModeBtn";
import { useQuery } from "@tanstack/react-query";
import { getProfileInfo } from "../../../../services/api/get-data/GetProfileInfo";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setUserInfo } from "../../../../hooks/redux/ProfileInfoSlice";
import { getCurrentPicture } from "../../../../hooks/profile-picture/Index";
import { PanelNotifications } from "../../notifications/PanelNotifications";
import { PageTour } from "../../../common/tour/PageTour";
import { dashboardSteps } from "../../../../configs/tours/DashboardTour";
import { myCoursesSteps } from "../../../../configs/tours/MyCoursesTour";
import { myReservesSteps } from "../../../../configs/tours/MyReservesTour";
import { myFavoriteCorsesSteps } from "../../../../configs/tours/MyFavoriteCoursesTour";
import { myFavoriteNewsSteps } from "../../../../configs/tours/MyFavoriteNewsTour";
import { myEventsSteps } from "../../../../configs/tours/MyEventsTour";
import { myHomeworkSteps } from "../../../../configs/tours/MyHomeworkTour";
import {
  myProfileSteps,
  myProfileStepsComplete,
} from "../../../../configs/tours/MyProfileTour";
import { myTicketsSteps } from "../../../../configs/tours/MyTicketsTour";
import { mySecuritySteps } from "../../../../configs/tours/MySecurityTour";
import { LanguageSwitcher } from "../../../common/languageSwitcher/LanguageSwitcher";

const PanelLeft = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const handleSteps = {
    currentLocation:
      location.pathname == "/panel/dashboard"
        ? dashboardSteps()
        : location.pathname == "/panel/myCourses"
          ? myCoursesSteps()
          : location.pathname == "/panel/myReserveCourses"
            ? myReservesSteps()
            : location.pathname == "/panel/myFavCourses"
              ? myFavoriteCorsesSteps()
              : location.pathname == "/panel/myFavNews"
                ? myFavoriteNewsSteps()
                : location.pathname == "/panel/profile/editProfile"
                  ? (userInfo?.profileCompletionPercentage >= 80
                    ? myProfileStepsComplete(navigate)
                    : myProfileSteps(navigate))
                  : location.pathname == "/panel/tickets"
                    ? myTicketsSteps()
                    : location.pathname == "/panel/security"
                      ? mySecuritySteps()
                      : location.pathname == "/panel/myEvents"
                        ? myEventsSteps()
                        : location.pathname == "/panel/myHomework"
                          ? myHomeworkSteps()
                          : undefined,
};

  const { data, isPending, isError } = useQuery({
    queryKey: ["profileInfo"],
    queryFn: getProfileInfo,
  });

  useEffect(() => {
    dispatch(setUserInfo(data));
  }, [data, isPending, isError, dispatch]);

  return (
    <div className="w-full lg:w-[80%] 2xl:w-full">
      {/* header */}
      <div className="panel-layout-header h-16 lg:h-20 px-3 bg-white rounded-2xl shadow dark:bg-gray-900 flex justify-between items-center">
        {/* right */}
        <div className="flex items-center gap-3">
          <img src={academyLogo} className="w-9 lg:hidden" />

          <div className="hidden lg:flex items-center gap-3">
            <Link
              to={"/panel/profile"}
              className="w-15 h-15 rounded-full bg-(--color-primary) relative"
            >
              <div className="w-full h-full rounded-full overflow-hidden">
                <img
                  src={getCurrentPicture(data) ?? userIcon}
                  className="h-full mx-auto"
                />
              </div>

              <div
                className="
									w-5 h-5 rounded-full 
									bg-(--color-PartCard) 
									absolute bottom-0.5 right-0.5 
									flex justify-center items-center
								"
              >
                <img src={editIcon} className="w-[90%]" />
              </div>
            </Link>

            <div className="text-xl text-center">
              {data?.fName} {data?.lName}
              <div className="text-[15px] text-(--color-body)">{t("panelLayout.textHeader")}</div>
            </div>
          </div>
        </div>

        {/* left */}
        <div className="flex items-center gap-3">
          {handleSteps.currentLocation && (
            <PageTour steps={handleSteps.currentLocation} />
          )}
          <LanguageSwitcher/>
          <PanelNotifications />
          <Link
            to={"/"}
            className={`
							w-12 h-12 rounded-full
							shadow-[0px_0px_2px_#ccc] hover:shadow-[0px_0px_6px_#aaa]
							dark:shadow-[0px_0px_2px_#eee] dark:hover:shadow-[0px_0px_6px_#fff]
							flex justify-center items-center
							cursor-pointer transition-all
							bg-(image:--dark-icon) bg-center bg-size-[50%] bg-no-repeat
							dark:bg-(image:--light-icon)
						`}
            style={{
              "--dark-icon": `url("${homeIconLight}")`,
              "--light-icon": `url("${homeIconDark}")`,
            }}
          ></Link>
          <DarkModeBtn />
        </div>
      </div>

      {/* content */}
      {isPending ? (
        <Loading />
      ) : isError ? (
        <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
          {" "}
          {t("panelLayout.textError")}{" "}
        </p>
      ) : (
        <Outlet />
      )}
    </div>
  );
};

export { PanelLeft };
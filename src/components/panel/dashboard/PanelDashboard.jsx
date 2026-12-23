import { useDispatch, useSelector } from "react-redux";
import { PanelDashboardBottomPart } from "./bottom/PanelDashboardBottomPart";
import { PanelDashboardMiddlePart } from "./middle/PanelDashboardMiddlePart";
import { PanelDashboardUpperPart } from "./upper/PanelDashboardUpperPart";
import { useEffect } from "react";
import { useTour } from "@reactour/tour";
import { dashboardSteps } from "../../../configs/tours/DashboardTour";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";

const PanelDashboard = () => {
  const { setSteps, setCurrentStep, setIsOpen } = useTour();

  const dispatch = useDispatch();

  const userIInfo = useSelector((state) => state.profileInfo?.userInfo);

  const userHasSeenTour = Number(localStorage.getItem("userId"));

  useEffect(() => {
    if (
      userIInfo?.id &&
      userHasSeenTour != userIInfo?.id &&
      userIInfo?.profileCompletionPercentage <= 80
    ) {
      setSteps(dashboardSteps());
      setCurrentStep(0);
      setIsOpen(true);
      localStorage.setItem("userId", userIInfo?.id);
    }
  }, [userIInfo, userHasSeenTour]);

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutDashboard:
          "The dashboard is the user's personal overview page, where they can access the following information and features: Current Date and Time: Displays the current date and time. Profile Completion: Shows the percentage of the user's profile completion. User Comments: Provides access to the user's comments on courses and news articles. Latest Courses: Displays a list of the newest courses available on the website. Additionally, the main layout provides access to these features: Notifications: Supports bilingual notifications. React Tour: An interactive guided tour that helps users understand and navigate the website's features.",
      }),
    );

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch]);

  return (
    <div className="w-full h-fit py-4 mt-5 flex flex-col gap-5">
      {/* greeting and time */}
      <PanelDashboardUpperPart
        userFName={userIInfo?.fName}
        gender={userIInfo?.gender}
      />

      {/* comment date and process */}
      {userIInfo?.profileCompletionPercentage && (
        <PanelDashboardMiddlePart
          profileCompletionPercentage={userIInfo?.profileCompletionPercentage}
        />
      )}

      {/* courses list */}
      <PanelDashboardBottomPart />
    </div>
  );
};

export { PanelDashboard };

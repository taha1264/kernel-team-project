import { Link, Outlet } from "react-router-dom";
import addImgIcon from "../../../assets/icons/panel/dashboard/image-add-02-stroke-rounded 1.svg";
import { ProfileUserInfo } from "./userInfo/ProfileUserInfo";
import { ProfileNavigates } from "./navigates/ProfileNavigates";
import { useDispatch, useSelector } from "react-redux";
import userIcon from "../../../assets/icons/panel/user-circle-svgrepo-com.svg";
import { Fragment, useEffect } from "react";
import { getCurrentPicture } from "../../../hooks/profile-picture/Index";
import { useTranslation } from "react-i18next";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";

const PanelProfile = () => {
  const { t, i18n } = useTranslation();
  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const dispatch = useDispatch();

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutEditProfilePage:
        "The Profile page allows users to view, complete, and edit their personal information. The page is organized into several horizontally arranged tabs that users can click to switch between different profile sections. Profile sections include: Personal Information Profile Picture Residential Address Social Media Links, such as LinkedIn and Telegram Each section contains information that users can view and edit. If a user has not provided certain information yet, they can complete it from the corresponding section. The page also displays the user's profile completion percentage. Use the available profile data to answer questions about the user's information. Do not assume that missing information has been provided."
      }),
    );

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch]);

  return (
    <div
      className="pt-30 bg-(--color-primary) w-full h-fit rounded-2xl mt-5 shadow-lg overflow-hidden"
      dir={i18n.dir()}
    >
      <div className="my-profile-info-page w-full py-4 bg-white dark:bg-gray-800 flex flex-col gap-5">
        {/* profile pic */}
        <div
          className="
						panel-profile-pic
						w-35 h-35 mr-5 -mt-20 rounded-full 
						bg-(--color-primary2) border-6 border-white 
						relative 
						flex justify-center items-center
					"
        >
          <div className="w-full h-full rounded-full overflow-hidden">
            <img
              src={getCurrentPicture(userInfo) ?? userIcon}
              className="h-full mx-auto"
            />
          </div>

          <Link
            to={"/panel/profile/profilePicture"}
            className="
							navigate-to-add-picture-to-profile
							absolute bottom-1 right-2 
							w-7 h-7 rounded-full bg-(--color-primary2) 
							border-3 border-white 
							flex justify-center items-center
						"
          >
            <img src={addImgIcon} className="w-[70%]" />
          </Link>
        </div>

        {/* user info */}
        {userInfo && (
          <ProfileUserInfo
            fName={userInfo?.fName}
            lName={userInfo?.lName}
            phoneNumber={userInfo?.phoneNumber}
            gmail={userInfo?.gmail}
            nationalCode={userInfo?.nationalCode}
            userAbout={userInfo?.userAbout}
          />
        )}

        {/* navigates */}
        <div className="panel-profile-navigates w-full border-b border-(--color-Footer) text-(--color-body) mt-2">
          <div className="w-[94%] mx-auto flex items-center gap-6 md:gap-15 overflow-x-auto [scrollbar-width:none]">
            <ProfileNavigates
              navTo={"/panel/profile/editProfile"}
              note={t("panelProfile.navigates.note1")}
              classTour="panel-my-edit-profile"
            />
            <ProfileNavigates
              navTo={"/panel/profile/profilePicture"}
              note={t("panelProfile.navigates.note2")}
              classTour="panel-my-edit-pic"
            />
            {userInfo?.birthDay && (
              <Fragment>
                <ProfileNavigates
                  navTo={"/panel/profile/profileLocation"}
                  note={t("panelProfile.navigates.note3")}
                  classTour="panel-my-edit-loc"
                />
                <ProfileNavigates
                  navTo={"/panel/profile/profileLinks"}
                  note={t("panelProfile.navigates.note4")}
                  classTour="panel-my-edit-links"
                />
              </Fragment>
            )}
          </div>
        </div>

        {/* content */}
        <div className="w-[94%] mx-auto h-fit py-2">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export { PanelProfile };

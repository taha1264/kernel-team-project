import academyLogo from "../../../../assets/icons/authLayout/authLogo.svg";
import dashboardIcon from "../../../../assets/icons/panel/dashboard-circle-stroke-rounded 1.svg";
import myCourseIcon from "../../../../assets/icons/panel/book-02-stroke-rounded 1.svg";
import myReserveIcon from "../../../../assets/icons/panel/time-setting-03-stroke-rounded 1.svg";
import myCourseFavIcon from "../../../../assets/icons/panel/book-bookmark-02-stroke-rounded 1.svg";
import myNewsFavIcon from "../../../../assets/icons/panel/file-bookmark-stroke-rounded 1.svg";
import profileIcon from "../../../../assets/icons/panel/user-edit-01-stroke-rounded 1.svg";
// import paymentIcon from "../../../../assets/icons/panel/money-send-02-stroke-rounded 1.svg";
import securityIcon from "../../../../assets/icons/panel/security-safe-svgrepo-com.svg";
import userSettingIcon from "../../../../assets/icons/panel/user-settings-01-stroke-rounded 1.svg";
import logoutIcon from "../../../../assets/icons/panel/logout-03-stroke-rounded 1.svg";
import { PanelNavigates } from "./navigates/PanelNavigates";
import { Fragment, useState } from "react";
import { ConfirmModal } from "../../../common/confirmModal/ConfirmModal";
import { removeItem } from "../../../../hooks/local-storage/index";
import modalIcon from "../../../../assets/icons/authLayout/user-story-stroke-rounded (1) 1.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { PanelAccountsModal } from "../../accounts/PanelAccountsModal";
import { Bookmark, Mail, Watch } from "react-feather";
import { useTranslation } from "react-i18next";

const PanelRight = () => {
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [showAccounts, setShowAccounts] = useState(false);

  const { t, i18n } = useTranslation();

  const handleConfirm = () => {
    setShowModal(false);
    removeItem("token");
    navigate("/");
  };

  const handleCancel = () => {
    setShowModal(false);
  };

  return (
    <Fragment>
      {/* accounts modal */}
      <PanelAccountsModal
        showModal={showAccounts}
        setShowModal={setShowAccounts}
      />

      {/* modal */}
      <ConfirmModal
        showModal={showModal}
        handleConfirm={handleConfirm}
        handleCancel={handleCancel}
        icon={modalIcon}
        question={t("panelLayout.modal.question")}
        note={t("panelLayout.modal.note")}
        buttonsNote={t("panelLayout.modal.buttonsNote")}
      />

      <div
        className="w-70 py-4 rounded-2xl bg-white dark:bg-gray-900 shadow hidden lg:flex flex-col items-center"
        dir={i18n.dir()}
      >
        {/* logo */}
        <div className="flex w-fit items-center gap-3">
          {/* logo */}
          <img src={academyLogo} className="w-10" />

          {/* note */}
          <div className="text-[#3772FF] text-[15px] font-bold hidden lg:block">
            {t("panelLayout.note1")}
          </div>
        </div>

        <div className="panel-layout-navigates w-[85%] mt-8 flex flex-col gap-2">
          <span className="text-(--color-body) text-[14px]">
            {t("panelLayout.note2")}
          </span>

          <PanelNavigates
            navigateTo={"/panel/dashboard"}
            note={t("panelLayout.PanelNavigates.dashboard")}
            icon={dashboardIcon}
          />
          <PanelNavigates
            navigateTo={"/panel/myCourses"}
            note={t("panelLayout.PanelNavigates.myCourses")}
            icon={myCourseIcon}
          />
          <PanelNavigates
            navigateTo={"/panel/myReserveCourses"}
            note={t("panelLayout.PanelNavigates.MyReservation")}
            icon={myReserveIcon}
          />
          <PanelNavigates
            navigateTo={"/panel/myHomework"}
            note={t("panelLayout.PanelNavigates.MyHomework")}
            icon={myCourseIcon}
          />
          <PanelNavigates
            navigateTo={"/panel/myFavCourses"}
            note={t("panelLayout.PanelNavigates.InterestOfTheCourse")}
            icon={myCourseFavIcon}
          />
          <PanelNavigates
            navigateTo={"/panel/myFavNews"}
            note={t("panelLayout.PanelNavigates.ArticlesInterest")}
            icon={myNewsFavIcon}
          />
          <PanelNavigates
            navigateTo={"/panel/profile/editProfile"}
            activeWhen={"/panel/profile"}
            note={t("panelLayout.PanelNavigates.profile")}
            icon={profileIcon}
          />
          <div className="flex items-center w-full h-11 rounded-4xl text-[15px]">
            <NavLink
              to="/panel/tickets"
              className={({ isPending }) =>
                location.pathname.startsWith("/panel/tickets")
                  ? "w-full h-full rounded-4xl bg-(--color-primary) flex items-center gap-2 px-3 text-white transition-colors shadow-md"
                  : isPending
                    ? "w-full h-full rounded-4xl flex items-center gap-2 px-3"
                    : "w-full h-full rounded-4xl flex items-center gap-2 px-3 transition-colors"
              }
            >
              <Mail size={"20"} />
              {t("panelLayout.PanelNavigates.tickets")}
            </NavLink>
          </div>
          <div className="flex items-center w-full h-11 rounded-4xl text-[15px]">
            <NavLink
              to="/panel/myEvents"
              className={({ isPending }) =>
                location.pathname.startsWith("/panel/myEvents")
                  ? "w-full h-full rounded-4xl bg-(--color-primary) flex items-center gap-2 px-3 text-white transition-colors shadow-md"
                  : isPending
                    ? "w-full h-full rounded-4xl flex items-center gap-2 px-3"
                    : "w-full h-full rounded-4xl flex items-center gap-2 px-3 transition-colors"
              }
            >
              <Watch size={"20"} />
              {t("panelLayout.PanelNavigates.myEvents")}
            </NavLink>
          </div>

          <div className="flex items-center w-full h-11 rounded-4xl text-[15px]">
            <NavLink
              to="/panel/myClassrooms"
              className={({ isPending }) =>
                location.pathname.startsWith("/panel/myClassrooms")
                  ? "w-full h-full rounded-4xl bg-(--color-primary) flex items-center gap-2 px-3 text-white transition-colors shadow-md"
                  : isPending
                    ? "w-full h-full rounded-4xl flex items-center gap-2 px-3"
                    : "w-full h-full rounded-4xl flex items-center gap-2 px-3 transition-colors"
              }
            >
              <Bookmark size={"20"} />
              {t("panelLayout.PanelNavigates.myClassrooms")}
            </NavLink>
          </div>
        </div>
{/* 
        <div className="w-[85%] mt-8 flex flex-col gap-2">
          <span className="text-(--color-body) text-[14px]">
            {t("panelLayout.payMent.text")}
          </span>

          <PanelNavigates
            navigateTo={"/panel/payments"}
            note={t("panelLayout.payMent.pay")}
            icon={paymentIcon}
          />
        </div> */}

        <div className="w-[85%] mt-8 flex flex-col gap-2">
          <span className="text-(--color-body) text-[14px]">
            {t("panelLayout.security.security")}
          </span>

          <PanelNavigates
            navigateTo={"/panel/security"}
            note={t("panelLayout.security.SecuritySettings")}
            icon={securityIcon}
          />
        </div>

        {/* accounts */}
        <div className="flex items-center w-[85%] h-11 rounded-4xl text-[15px] text-center mt-20 border border-(--color-Footer)">
          <div
            onClick={() => setShowAccounts(true)}
            className="w-full h-full rounded-4xl shadow flex items-center gap-2 px-3 cursor-pointer"
          >
            <img src={userSettingIcon} className="h-[55%]" />
            {t("panelLayout.text")}
          </div>
        </div>

        {/* logout */}
        <div
          onClick={() => setShowModal(true)}
          className="flex items-center w-[85%] h-11 rounded-4xl text-[15px] text-center mt-2 border border-(--color-Footer)"
        >
          <div className="w-full h-full rounded-4xl shadow flex items-center gap-2 px-3 cursor-pointer text-(--color-danger)">
            <img src={logoutIcon} className="h-[55%]" />
            {t("panelLayout.text1")}
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export { PanelRight };
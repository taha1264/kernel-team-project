import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Fragment, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import {
  addCourseLike,
  addCourseDissLike,
} from "../../../../services/api/post-data/CourseLikeDislike";
import { addCourseReserve } from "../../../../services/api/post-data/AddCourseReserve";
import { addCourseFavorite } from "../../../../services/api/post-data/AddCourseFavorite";
import {
  deleteCourseDisLike,
  deleteCourseFavorite,
  deleteCourseLike,
} from "../../../../services/api/delete-data/DeleteCourseLike";

import calenderIcon from "../../../../assets/icons/newsdetail/calendar-03-stroke-rounded 1.svg";
import viewIcon from "../../../../assets/icons/newsdetail/view-stroke-rounded (1) 1.svg";
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg";
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg";
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg";
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg";
import saveIcon from "../../../../assets/icons/newsdetail/save-add-svgrepo-com.svg";
import saveIconActive from "../../../../assets/icons/newsdetail/save-add-svgrepo-comActive.svg";
import student from "../../../../assets/icons/courseDetail/students-stroke-rounded 1.svg";
import defaultCourseImage from "../../../../assets/pictures/home/images.jpg";

import { CourseReserveModal } from "./modal/CourseReserveModal";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../../hooks/redux/CurrentContentSlice";
import { useActions } from "../../../../hooks/aiActions/useActions";
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

const toastStyle = {
  borderRadius: "16px",
  background: "#1f4a69",
  color: "#fff",
  padding: "12px 20px",
  fontSize: "15px",
};

const dangerToastStyle = { ...toastStyle, background: "#8a3b3b" };

const useToggleMutation = ({
  id,
  addFn,
  removeFn,
  addToast,
  removeToast,
  invalidateKeys,
}) => {
  const { t, i18n } = useTranslation();

  const queryClient = useQueryClient();

  const buildOptions = (mutationFn, { text, icon, style }) => ({
    mutationFn,
    onMutate: () => {
      toast.loading(t("coursesDetail.toast.loading"), {
        id,
        style: { ...toastStyle, direction: i18n.dir() },
      });
    },
    onSuccess: () => {
      toast(text, {
        id,
        icon,
        style: { ...(style ?? toastStyle), direction: i18n.dir() },
      });
    },
    onError: (error) => {
      toast.error(`${t("coursesDetail.toast.problem")}: ${getErrorMessage(error)}`, {
        id,
      });
    },
    onSettled: () => {
      invalidateKeys.forEach((queryKey) =>
        queryClient.invalidateQueries({ queryKey }),
      );
    },
  });

  const add = useMutation(buildOptions(addFn, addToast));
  const remove = useMutation(buildOptions(removeFn, removeToast));

  return { add, remove, isPending: add.isPending || remove.isPending };
};

export const CoursesDetailHeader = ({ coursesData }) => {
  const { t, i18n } = useTranslation();
  const isFa = i18n.resolvedLanguage === "fa";

  const handleDate = (date) => {
    if (!date) return "";
    const parsed = new Date(date);
    if (isNaN(parsed.getTime())) return "";

    return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
      calendar: isFa ? "persian" : "gregory",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Tehran",
    }).format(parsed);
  };

  const [showModal, setShowModal] = useState(false);
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userProfileCompletion = useSelector(
    (state) => state.profileInfo?.userInfo?.profileCompletionPercentage,
  );

  const courseId = coursesData?.courseId;

  const { registerAction } = useActions();

  // giving the details to ai
  useEffect(() => {
    if (coursesData) {
      dispatch(
        setCurrentContent({
          type: "course",
          id: courseId,
          data: {
            title: coursesData.title,
            teacherName: coursesData.teacherName,
            description: coursesData.describe,
            coursePrice: coursesData.cost,
            isLike: coursesData.userIsLiked,
            isDislike: coursesData.userIsDissLike,
            likeId: coursesData.userLikedId,
            dislikeId: coursesData.userDissLikeId,
            isUserFavorite: coursesData.isUserFavorite,
            userFavoriteId: coursesData.userFavoriteId,
            isCourseReserved: coursesData.isCourseReseve,
            reservedNote:
              "user can't undo the reserve from course detail page. they can do that from myReserve page in panel",
          },
        }),
      );
    }

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [courseId, dispatch, coursesData]);

  const baseKeys = [
    ["coursesList"],
    ["courseDetail", courseId],
    ["courseDetail"],
  ];

  // ---------- reserve ----------
  const reserveMutation = useMutation({
    mutationFn: addCourseReserve,
    onSuccess: () => {
      setShowModal(true);
    },
    onError: (error) => {
      toast.error(`${t("coursesDetail.toast.problem")}: ${getErrorMessage(error)}`);
    },
    onSettled: () => {
      [["courseReserve"], ...baseKeys].forEach((queryKey) =>
        queryClient.invalidateQueries({ queryKey }),
      );
    },
  });

  const handleReserve = useCallback(async () => {
    if (userProfileCompletion < 80) {
      toast.error(t("coursesDetail.toast.profileIncomplete"));
      return;
    }

    if (reserveMutation.isPending) {
      throw new Error("Reserve action is already pending");
    }

    await reserveMutation.mutateAsync({ courseId });
  }, [courseId, reserveMutation, userProfileCompletion]);

  // ---------- like ----------
  const like = useToggleMutation({
    id: "course-like",
    addFn: addCourseLike,
    removeFn: deleteCourseLike,
    addToast: { text: t("coursesDetail.toast.likeAdded"), icon: "👍" },
    removeToast: { text: t("coursesDetail.toast.likeRemoved"), icon: "✔️" },
    // like and dislike affect each other, so refetch both
    invalidateKeys: baseKeys,
  });

  const handleLike = useCallback(async () => {
    if (userProfileCompletion < 80) {
      toast.error(t("coursesDetail.toast.profileIncomplete"));
      return;
    }

    if (like.isPending) {
      throw new Error("Like action is already pending");
    }

    if (coursesData?.userIsLiked) {
      await like.remove.mutateAsync(coursesData?.userLikedId);
    } else {
      await like.add.mutateAsync(courseId);
    }
  }, [
    like,
    coursesData?.userIsLiked,
    coursesData?.userLikedId,
    courseId,
    userProfileCompletion,
    t,
  ]);

  // ---------- dislike ----------
  const dislike = useToggleMutation({
    id: "course-dislike",
    addFn: addCourseDissLike,
    removeFn: deleteCourseDisLike,
    addToast: {
      text: t("coursesDetail.toast.dislikeAdded"),
      icon: "👎",
      style: dangerToastStyle,
    },
    removeToast: {
      text: t("coursesDetail.toast.dislikeRemoved"),
      icon: "✔️",
    },
    invalidateKeys: baseKeys,
  });

  const handleDisLike = useCallback(async () => {
    if (userProfileCompletion < 80) {
      toast.error(t("coursesDetail.toast.profileIncomplete"));
      return;
    }

    if (dislike.isPending) {
      throw new Error("Dislike action is already pending");
    }

    if (coursesData?.userIsDissLike) {
      await dislike.remove.mutateAsync(coursesData?.userDissLikeId);
    } else {
      await dislike.add.mutateAsync(courseId);
    }
  }, [
    dislike,
    coursesData?.userIsDissLike,
    coursesData?.userDissLikeId,
    courseId,
    userProfileCompletion,
    t,
  ]);

  // ---------- favorite ----------
  const favorite = useToggleMutation({
    id: "course-favorite",
    addFn: addCourseFavorite,
    removeFn: deleteCourseFavorite,
    addToast: { text: t("coursesDetail.toast.favoriteAdded"), icon: "❤️" },
    removeToast: {
      text: t("coursesDetail.toast.favoriteRemoved"),
      icon: "✔️",
    },
    invalidateKeys: [...baseKeys, ["favCourses"]],
  });

  const handleFavorite = useCallback(async () => {
    if (userProfileCompletion < 80) {
      toast.error(t("coursesDetail.toast.profileIncomplete"));
      return;
    }

    if (favorite.isPending) {
      throw new Error("Favorite action is already pending");
    }

    if (coursesData?.userFavorite) {
      await favorite.remove.mutateAsync(coursesData?.userFavoriteId);
    } else {
      await favorite.add.mutateAsync(courseId);
    }
  }, [
    favorite,
    coursesData?.userFavorite,
    coursesData?.userFavoriteId,
    courseId,
    userProfileCompletion,
    t,
  ]);

  // putting functions into action provider
  useEffect(() => {
    const unregisterActions = [
      registerAction("courseReserve", handleReserve),
      registerAction("courseLike", handleLike),
      registerAction("courseDislike", handleDisLike),
      registerAction("courseFavorite", handleFavorite),
    ];

    return () =>
      unregisterActions.forEach((handleFunction) => handleFunction());
  }, [
    registerAction,
    handleReserve,
    handleLike,
    handleDisLike,
    handleFavorite,
  ]);

  const iconButtonClass = `
        w-9 h-9 sm:w-10 sm:h-10
        rounded-full border-3 border-gray-200
        flex items-center justify-center
        dark:bg-(--color-body) cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
    `;

  return (
    <Fragment>
      <CourseReserveModal showModal={showModal} setShowModal={setShowModal} />

      <section className="flex flex-col-reverse lg:flex-row gap-10">
        <div className="w-full lg:w-260 min-w-0 h-64 lg:h-107 rounded-3xl overflow-hidden bg-[#4FC3FF]">
          <img
            src={coursesData?.imageAddress || defaultCourseImage}
            alt={coursesData?.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = defaultCourseImage;
            }}
            className="w-full h-full object-cover block"
          />
        </div>

        <div
          dir={i18n.dir()}
          className="relative w-full lg:w-160 border-4 border-gray-200 rounded-3xl p-5 flex flex-col gap-1"
        >
          {coursesData?.active && (
            <div
              className="
								h-fit w-fit px-2.5 py-0.5
								flex justify-center items-center gap-1
								bg-(--color-liveBox) rounded-4xl
								shadow-[0_6px_3px_#6B6B6B1A] text-(--color-danger)
								
							"
            >
              <div className="w-2 h-2 rounded-full bg-(--color-danger) animate-bounce"></div>
              {t("coursePackage.live")}
            </div>
          )}

          <h1 className="text-3xl leading-10">
            {coursesData?.title ?? t("coursesDetail.notFound")}
          </h1>

          <div className="flex items-center gap-2 py-2">
            <img
              src={student}
              alt=""
              className="w-5 h-5 bg-[#a7a7a7] rounded-2xl"
            />
            <span>{coursesData?.studentCount}</span>
            <p className="text-[#787878]">{t("coursesDetail.header.students")}</p>
          </div>

          <div className="flex gap-2 py-3">
            <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">
              {coursesData?.courseLevelName}
            </span>
            <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">
              {coursesData?.courseStatusName}
            </span>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center gap-2 py-2">
              <img
                src={calenderIcon}
                alt={t("coursesDetail.header.startDate")}
                className="w-5 h-5 bg-[#a7a7a7] rounded-2xl"
              />
              <span>{handleDate(coursesData?.startTime)}</span>
              <p className="text-[#787878]">{t("coursesDetail.header.start")}</p>
            </div>

            <div className="flex items-center gap-2 py-2">
              <img
                src={calenderIcon}
                alt={t("coursesDetail.header.endDate")}
                className="w-5 h-5 bg-[#a7a7a7] rounded-2xl"
              />
              <span>{handleDate(coursesData?.endTime)}</span>
              <p className="text-[#787878]">{t("coursesDetail.header.end")}</p>
            </div>

            <div className="flex items-center gap-2 py-2">
              <img
                src={viewIcon}
                alt={t("coursesDetail.header.views")}
                className="w-5 h-5 bg-[#a7a7a7] rounded-2xl"
              />
              {/* if the view-count field name in the API is different, change it here */}
              <span>{coursesData?.viewCount ?? 0}</span>
              <p className="text-[#787878]">{t("coursesDetail.header.views")}</p>
            </div>

            {/* compare */}
            <button
              type="button"
              onClick={() => navigate(`/compare?ids=${courseId}`)}
              className="flex items-center gap-2 py-2 w-fit cursor-pointer group"
            >
              <span className="w-5 h-5 bg-[#a7a7a7] rounded-2xl flex items-center justify-center text-white">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 7h13M16 3l4 4-4 4M17 17H4M8 13l-4 4 4 4" />
                </svg>
              </span>
              <span className="text-[#787878] group-hover:text-(--color-primary) transition-colors">
                {t("compare.addToCompare")}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 py-2">
            <span className="text-2xl">
              {Number(coursesData?.cost ?? 0).toLocaleString(
                isFa ? "fa-IR" : "en-US",
              )}
            </span>
            <h2 className="text-blue-600 text-sm font-bold">
              {t("coursePackage.currency")}
            </h2>
          </div>

          <div className="flex flex-nowrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleReserve}
              disabled={
                reserveMutation.isPending || coursesData?.isCourseReseve
              }
              className="
								flex-1 min-w-0 px-6 py-2 rounded-4xl
								bg-(--color-primary) hover:bg-(--color-boxHeaderAccount)
								transition-colors shadow
								text-white cursor-pointer
								disabled:opacity-50 disabled:cursor-not-allowed
							"
            >
              {coursesData?.isCourseReseve
                ? t("coursesDetail.header.reserved")
                : t("coursesDetail.header.reserve")}
            </button>

            <div className="flex shrink-0 gap-1.5 sm:gap-2">
              {/* favorite */}
              <button
                type="button"
                title={t("coursesDetail.header.save")}
                onClick={handleFavorite}
                disabled={favorite.isPending}
                className={iconButtonClass}
              >
                <img
                  src={coursesData?.userFavorite ? saveIconActive : saveIcon}
                  alt={t("coursesDetail.header.save")}
                  className="w-5 h-5"
                />
              </button>

              {/* like */}
              <button
                type="button"
                title={t("coursesDetail.header.likeTitle", {
                  count: coursesData?.likeCount ?? 0,
                })}
                onClick={handleLike}
                disabled={like.isPending}
                className={iconButtonClass}
              >
                <img
                  src={coursesData?.userIsLiked ? likeIconActive : likeIcon}
                  alt={t("comments.like")}
                  className="w-5 h-5"
                />
              </button>

              {/* dislike */}
              <button
                type="button"
                title={t("coursesDetail.header.dislikeTitle", {
                  count: coursesData?.dissLikeCount ?? 0,
                })}
                onClick={handleDisLike}
                disabled={dislike.isPending}
                className={iconButtonClass}
              >
                <img
                  src={
                    coursesData?.userIsDissLike
                      ? dislikeIconActive
                      : dislikeIcon
                  }
                  alt={t("comments.dislike")}
                  className="w-5 h-5"
                />
              </button>
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  );
};

export default CoursesDetailHeader;
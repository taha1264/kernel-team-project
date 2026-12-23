import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { addFavoriteNews } from "../../../../services/api/post-data/AddFavoriteNews";
import calenderIcon from "../../../../assets/icons/newsdetail/calendar-03-stroke-rounded 1.svg";
import viewIcon from "../../../../assets/icons/newsdetail/view-stroke-rounded (1) 1.svg";
import likeIcon from "../../../../assets/icons/newsdetail/like-svgrepo-com(3).svg";
import likeIconActive from "../../../../assets/icons/newsdetail/like-svgrepo-comActive.svg";
import dislikeIcon from "../../../../assets/icons/newsdetail/dislike-svgrepo-com(1).svg";
import dislikeIconActive from "../../../../assets/icons/newsdetail/dislike-svgrepo-comActive.svg";
import saveIcon from "../../../../assets/icons/newsdetail/save-add-svgrepo-com.svg";
import saveIconActive from "../../../../assets/icons/newsdetail/save-add-svgrepo-comActive.svg";
import defaultNewsImage from "../../../../assets/pictures/home/images (1).jpg";
import { useCallback, useEffect } from "react";
import { deleteFavoriteNews } from "../../../../services/api/delete-data/DeleteFavoriteNews";
import { deleteLikeNews } from "../../../../services/api/delete-data/DeleteNewsLike";
import {
  addDislikeNews,
  addLikeNews,
} from "../../../../services/api/post-data/AddNewsLike";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../../hooks/redux/CurrentContentSlice";
import { useDispatch, useSelector } from "react-redux";
import { useActions } from "../../../../hooks/aiActions/useActions";
import { getErrorMessage } from "../../../../services/interceptor/getErrorMessage";

export const NewsDetailHeader = ({ newsData }) => {
  const { t, i18n } = useTranslation();
  const isFa = i18n.resolvedLanguage === "fa";

  const toastStyle = {
    direction: i18n.dir(),
    borderRadius: "16px",
    background: "#1f4a69",
    color: "#fff",
    padding: "12px 20px",
    fontSize: "15px",
  };

  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  const userProfileCompletion = useSelector(
    (state) => state.profileInfo?.userInfo?.profileCompletionPercentage,
  );

  const { registerAction } = useActions();
  // giving the details to ai
  useEffect(() => {
    if (newsData) {
      dispatch(
        setCurrentContent({
          type: "newsOrBlog",
          id: newsData.id,
          data: {
            title: newsData.title,
            writerFullName: newsData.addUserFullName,
            description: newsData.describe,
            currentView: newsData.currentView,
            isLike: newsData.currentUserIsLike,
            isDislike: newsData.currentUserIsDissLike,
            likeId: newsData.likeId,
            dislikeNote:
              "the ability to delete dislike is unavailable (someone needs to fix api)",
            isUserFavorite: newsData.isCurrentUserFavorite,
            userFavoriteId: newsData.currentUserFavoriteId,
          },
        }),
      );
    }

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch, newsData]);

  // favorite
  const favoriteMutation = useMutation({
    mutationFn: addFavoriteNews,
    onSuccess: (res) => {
      if (!res.success) {
        toast.error(res.message);
        return;
      }
      toast(t("newsDetail.toast.favoriteAdded"), {
        icon: "❤️",
        style: toastStyle,
      });
      queryClient.invalidateQueries({ queryKey: ["newsList"] });
      queryClient.invalidateQueries({ queryKey: ["favNews"] });
    },
    onError: (error) => {
      toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`);
    },
  });

  const deleteFavoriteMutation = useMutation({
    mutationFn: deleteFavoriteNews,
    onSuccess: () => {
      toast.success(t("newsDetail.toast.favoriteRemoved"));
      queryClient.invalidateQueries({ queryKey: ["newsList"] });
    },
    onError: (error) => {
      toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`);
    },
  });

  useEffect(() => {
    if (favoriteMutation.isPending || deleteFavoriteMutation.isPending)
      toast(t("comments.loading"));
  }, [favoriteMutation, deleteFavoriteMutation]);

  const handleFavorite = useCallback(async () => {
    if (userProfileCompletion < 80) {
      toast.error(t("newsDetail.toast.profileIncomplete"));
      return;
    }

    if (deleteFavoriteMutation.isPending || favoriteMutation.isPending) {
      throw new Error("Favorite action is already pending");
    }

    if (newsData?.currentUserFavoriteId != null) {
      await deleteFavoriteMutation.mutateAsync(newsData?.currentUserFavoriteId);
    } else {
      await favoriteMutation.mutateAsync(newsData?.id);
    }
  }, [
    newsData?.currentUserFavoriteId,
    deleteFavoriteMutation,
    favoriteMutation,
    newsData?.id,
    userProfileCompletion,
    t,
  ]);

  // like
  const addLikeMutation = useMutation({
    mutationFn: addLikeNews,
    onSuccess: (res) => {
      if (!res.success) {
        toast.error(res.message);
        return;
      }
      toast(t("newsDetail.toast.likeAdded"), { icon: "👍", style: toastStyle });
      queryClient.invalidateQueries({ queryKey: ["newsList"] });
    },
    onError: (error) => {
      toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`);
    },
  });

  const deleteLikeMutation = useMutation({
    mutationFn: deleteLikeNews,
    onSuccess: () => {
      toast.success(t("newsDetail.toast.likeRemoved"));
      queryClient.invalidateQueries({ queryKey: ["newsList"] });
    },
    onError: (error) => {
      toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`);
    },
  });

  useEffect(() => {
    if (addLikeMutation.isPending || deleteLikeMutation.isPending)
      toast(t("comments.loading"));
  }, [addLikeMutation, deleteLikeMutation]);

  const handleLike = useCallback(async () => {
    if (userProfileCompletion < 80) {
      toast.error(t("newsDetail.toast.profileIncomplete"));
      return;
    }

    if (deleteLikeMutation.isPending || addLikeMutation.isPending) {
      throw new Error("Reserve action is already pending");
    }

    if (newsData?.currentUserIsLike) {
      await deleteLikeMutation.mutateAsync(newsData?.likeId);
    } else {
      await addLikeMutation.mutateAsync(newsData?.id);
    }
  }, [
    deleteLikeMutation,
    addLikeMutation,
    newsData?.currentUserIsLike,
    newsData?.likeId,
    newsData?.id,
    userProfileCompletion,
    t,
  ]);

  // dislike
  const addDislikeMutation = useMutation({
    mutationFn: addDislikeNews,
    onSuccess: () => {
      toast(t("newsDetail.toast.dislikeAdded"), {
        icon: "👎",
        style: { ...toastStyle, background: "#8a3b3b" },
      });
      queryClient.invalidateQueries({ queryKey: ["newsList"] });
    },
    onError: (error) => {
      toast.error(`${t("comments.problem")} ${getErrorMessage(error)}`);
    },
  });

  // const deleteDisLikeMutation = useMutation({
  //     mutationFn: deleteCourseDisLike,
  //     onSuccess: () => {
  //         toast.success("لایک شما حذف شد")
  //         queryClient.invalidateQueries({ queryKey: ["coursesList"] })
  //     },
  //     onError: (error) => {
  //         toast.error("مشکلی پیش آمده " + error.message)
  //     },
  // })

  useEffect(() => {
    if (addDislikeMutation.isPending) toast(t("comments.loading"));
  }, [addDislikeMutation]);

  const handleDisLike = useCallback(async () => {
    if (userProfileCompletion < 80) {
      toast.error(t("newsDetail.toast.profileIncomplete"));
      return;
    }

    if (!newsData?.currentUserIsDissLike) {
      await addDislikeMutation.mutateAsync(newsData?.id);
    } else {
      toast.error(t("newsDetail.toast.dislikeAlreadyActive"));
    }
  }, [
    newsData?.currentUserIsDissLike,
    addDislikeMutation,
    newsData?.id,
    userProfileCompletion,
    t,
  ]);

  useEffect(() => {
    const unregisterActions = [
      registerAction("newsLike", handleLike),
      registerAction("newsDislike", handleDisLike),
      registerAction("newsFavorite", handleFavorite),
    ];

    return () =>
      unregisterActions.forEach((handleFunction) => handleFunction());
  }, [registerAction, handleLike, handleDisLike, handleFavorite]);

  const handleDate = (date) => {
    return new Intl.DateTimeFormat(isFa ? "fa-IR" : "en-US", {
      calendar: isFa ? "persian" : "gregory",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "Asia/Tehran",
    }).format(new Date(date));
  };

  return (
    <section className="flex flex-col-reverse lg:flex-row gap-10">
      <div className="w-full lg:w-260 min-w-0 h-64 lg:h-107 rounded-3xl overflow-hidden bg-[#4FC3FF]">
        <img
          src={
            newsData?.currentImageAddress ||
            newsData?.currentImageAddressTumb ||
            defaultNewsImage
          }
          alt={newsData?.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = defaultNewsImage;
          }}
          className="w-full h-full object-cover block"
        />
      </div>

      <div
        dir={i18n.dir()}
        className="w-full lg:w-160 border-4 border-gray-200 rounded-3xl p-5 flex flex-col gap-4"
      >
        <h1 className="text-3xl leading-10 ">{newsData?.title}</h1>

        <div className="flex gap-2 py-3">
          <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">
            {newsData?.keyword}
          </span>
          <span className="bg-[#5A7EFF] text-white text-xs px-3 py-1 rounded-full">
            {newsData?.newsCatregoryName}
          </span>
        </div>

        <div className="flex flex-col gap-2 text-sm ">
          <div className="flex items-center gap-2 py-2">
            <img
              src={calenderIcon}
              alt={t("newsDetail.header.date")}
              className="w-5 h-5 bg-[#a7a7a7] rounded-2xl"
            />
            <span>
              {newsData?.insertDate && handleDate(newsData?.insertDate)}
            </span>
          </div>
          <div className="flex items-center gap-2 py-2">
            <img
              src={viewIcon}
              alt={t("newsDetail.header.views")}
              className="w-5 h-5 bg-[#a7a7a7] rounded-2xl"
            />
            <span>{newsData?.currentView}</span>
          </div>
        </div>

        <span className="text-xs text-[#787878] pt-8">
          {t("newsDetail.header.publisher")}
        </span>

        <div className="flex flex-nowrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 rounded-full bg-gray-300" />
            <span className="text-xs sm:text-sm truncate">
              {newsData?.addUserFullName}
            </span>
          </div>

          <div className="flex shrink-0 gap-1.5 sm:gap-2">
            {/* favorite */}
            <button
              title={t("newsDetail.header.save")}
              onClick={handleFavorite}
              disabled={favoriteMutation.isPending}
              className={`
								w-9 h-9 sm:w-10 sm:h-10 
								rounded-full border-3 border-gray-200 
								flex items-center justify-center 
								dark:bg-(--color-body) cursor-pointer
							`}
            >
              <img
                src={
                  newsData?.currentUserFavoriteId != null ? saveIconActive : saveIcon
                }
                alt={t("newsDetail.header.save")}
                className="w-5 h-5"
              />
            </button>

            {/* like */}
            <button
              title={t("newsDetail.header.likeTitle", {
                count: newsData?.likeCount ?? 0,
              })}
              onClick={handleLike}
              disabled={addLikeMutation.isPending}
              className={`
								w-9 h-9 sm:w-10 sm:h-10 
								rounded-full border-3 border-gray-200 
								flex items-center justify-center 
								dark:bg-(--color-body) cursor-pointer
							`}
            >
              <img
                src={newsData?.currentUserIsLike ? likeIconActive : likeIcon}
                alt={t("comments.like")}
                className="w-5 h-5"
              />
            </button>

            {/* dislike */}
            <button
              title={t("newsDetail.header.dislikeTitle", {
                count: newsData?.dissLikeCount ?? 0,
              })}
              onClick={handleDisLike}
              disabled={addDislikeMutation.isPending}
              className={`
								w-9 h-9 sm:w-10 sm:h-10 
								rounded-full border-3 border-gray-200 
								flex items-center justify-center 
								dark:bg-(--color-body) cursor-pointer
							`}
            >
              <img
                src={
                  newsData?.currentUserIsDissLike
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
  );
};

export default NewsDetailHeader;
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Fragment, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import masterIcon from "../../../../assets/icons/news/quill-write-02-stroke-rounded 1.svg";

import calenderIcon from "../../../../assets/icons/newsdetail/calendar-03-stroke-rounded 1.svg";
import student from "../../../../assets/icons/courseDetail/students-stroke-rounded 1.svg";
import defaultCourseImage from "../../../../assets/pictures/home/images.jpg";

import { EventsRegisterModal } from "./modal/EventsRegisterModal";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../../hooks/redux/CurrentContentSlice";
import {
  getEventStatus,
  eventStatusBg,
  getTypeLabel,
} from "../../../common/eventsPackage/eventHelpers";
import { postRegister } from "../../../../services/api/post-data/PostEvents";
import { getItem } from "../../../../hooks/local-storage";
import {
  getCheckRegistrations,
  getRegistrations,
} from "../../../../services/api/get-data/GetEvents";
import { useActions } from "../../../../hooks/aiActions/useActions";

const EventDetailHeader = ({ eventData }) => {
  const { t, i18n } = useTranslation();
  const isFa = i18n.resolvedLanguage === "fa";

  const token = getItem("token");
  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const { registerAction } = useActions();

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

  const eventId = eventData?.id;

  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const eventStatus = getEventStatus(eventData?.beginDate);

  const isInPerson = eventData?.typeName === "حضوری";

  const { mutateAsync, isPending } = useMutation({
    mutationFn: postRegister,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["eventDetails"] });
      queryClient.invalidateQueries({ queryKey: ["eventRegisters"] });
      queryClient.invalidateQueries({ queryKey: ["eventCheckRegisters"] });
      toast.success(t("events.toast.registered"));
    },
  });

  const handleRegister = useCallback(async () => {
    if (userInfo?.profileCompletionPercentage < 80) {
      toast.error(t("events.toast.profileIncomplete"));
      return;
    }

    const body = {
      userId: userInfo?.id,
      userName: `${userInfo?.fName} ${userInfo?.lName}`,
      isRegistered: false,
      registeredAt: now,
      eventId: eventId,
    };

    if (!token) {
      toast.error(t("events.toast.loginFirst"))
      throw new Error("events.toast.loginFirst")
    }
    if (!userInfo) {
      toast.error(t("events.toast.userInfoError"))
      throw new Error("events.toast.userInfoError")
    };

    await mutateAsync(body);
  },[userInfo, mutateAsync, eventId]);

  const registrations = useQuery({
    queryFn: () => getRegistrations(eventId),
    queryKey: ["eventRegisters", eventId],
  });

  const checkRegistrations = useQuery({
    queryFn: () => getCheckRegistrations(eventId, userInfo?.id),
    queryKey: ["eventCheckRegisters", eventId, userInfo?.id],
    enabled: userInfo?.id && eventId ? true : false,
  });

  // giving the details to ai
  useEffect(() => {
    if (eventData) {
      dispatch(
        setCurrentContent({
          type: "event",
          id: eventId,
          data: {
            title: eventData.title,
            instructorName: eventData.instructorName,
            description: eventData.description,
            type: eventData.typeName,
            eventPrice: eventData.cost,
            address: eventData.address,
            addressNote: "If the event type is 'حضوری' look for the address",
            isEventRegistered: !!checkRegistrations?.data?.length,
            registeredNote:
              "user can't undo the register from event detail page. they can do that from myEvents page in panel",
          },
        }),
      );
    }

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [eventId, dispatch, eventData]);

  // putting functions into action provider
  useEffect(() => {
    const unregisterActions = [registerAction("eventRegister", handleRegister)];

    return () =>
      unregisterActions.forEach((handleFunction) => handleFunction());
  }, [registerAction, handleRegister]);

  return (
    <Fragment>
      <EventsRegisterModal showModal={showModal} setShowModal={setShowModal} />

      <section className="flex flex-col-reverse lg:flex-row gap-10">
        <div className="w-full lg:w-260 min-w-0 h-64 lg:h-107 rounded-3xl overflow-hidden bg-[#4FC3FF]">
          <img
            src={eventData?.image || defaultCourseImage}
            alt={eventData?.title}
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
          {eventStatus === "live" && (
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
            {eventData?.title ?? t("coursesDetail.notFound")}
          </h1>

          <div className="flex items-center gap-2 py-2">
            <img src={student} alt="" className="w-5 h-5 rounded-2xl" />
            <span>{registrations?.data?.length ?? 0}</span>
            <p className="text-[#787878]">
              {t("events.detail.registeredCount")}
            </p>
          </div>

          <div className="flex gap-2 py-3">
            <div
              className={`
                px-2.5 py-1 truncate max-w-40
                ${eventStatusBg[eventStatus]}
                rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
              `}
            >
              {getTypeLabel(t, eventData?.typeName)}
            </div>
            <div
              className={`
                px-2.5 py-1 truncate max-w-30
                ${eventStatusBg[eventStatus]}
                rounded-4xl shadow-[0_6px_3px_#6B6B6B1A]
              `}
            >
              {t(`events.status.${eventStatus}`)}
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center gap-2 py-2">
              <img
                src={calenderIcon}
                alt={t("coursesDetail.header.startDate")}
                className="w-5 h-5 rounded-2xl"
              />
              <span>{handleDate(eventData?.beginDate)}</span>
              <p className="text-[#787878]">
                {t("coursesDetail.header.start")}
              </p>
            </div>

            <div className="flex items-center gap-2 py-2">
              <img
                src={masterIcon}
                alt={t("coursesDetail.header.views")}
                className="w-5 h-5 rounded-2xl"
              />
              <span>{eventData?.instructorName}</span>
              <p className="text-[#787878]">{t("events.detail.instructor")}</p>
            </div>

            {isInPerson
              ? eventData?.address && (
                  <div className="flex items-center gap-2 py-2">
                    <p className="text-[#787878]">
                      {t("events.detail.address")}:
                    </p>
                    <span>{eventData.address}</span>
                  </div>
                )
              : eventData?.meetingLink && (
                  <div className="flex items-center gap-2 py-2">
                    <p className="text-[#787878]">
                      {t("events.detail.meetingLink")}:
                    </p>
                    <a
                      href={eventData.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="text-blue-600 underline truncate"
                    >
                      {eventData.meetingLink}
                    </a>
                  </div>
                )}
          </div>

          <div className="flex items-center gap-2 py-2">
            <span className="text-2xl">
              {eventData?.cost > 0 ? eventData?.cost : t("events.free")}
            </span>
            <h2 className="text-blue-600 text-sm font-bold">
              {eventData?.cost > 0 && t("coursePackage.currency")}
            </h2>
          </div>

          <div className="flex flex-nowrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleRegister}
              disabled={
                isPending ||
                checkRegistrations.data?.length > 0 ||
                checkRegistrations.isPending
              }
              className="
								flex-1 min-w-0 px-6 py-2 rounded-4xl
								bg-(--color-primary) hover:bg-(--color-boxHeaderAccount)
								transition-colors shadow
								text-white cursor-pointer
								disabled:opacity-50 disabled:cursor-not-allowed
							"
            >
              {checkRegistrations?.data?.length >= 1
                ? t("events.detail.registered")
                : t("events.detail.register")}
            </button>
          </div>
        </div>
      </section>
    </Fragment>
  );
};

export default EventDetailHeader;

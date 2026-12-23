import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { getMyRegistrations } from "../../../services/api/get-data/GetEvents";
import { PersianCalendar } from "persian-calendar-suite";
import { Loading } from "../../common/loading/Loading";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useNavigate } from "react-router-dom";


const PENDING_COLOR = "#ff9f43";
const APPROVED_COLOR = "#28c76f";
const isApproved = (item) => item?.registrations?.isRegistered === true;

const MyEvents = () => {
  const { t, i18n } = useTranslation();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isFa = i18n.resolvedLanguage === "fa";

  const userInfo = useSelector((state) => state.profileInfo?.userInfo);

  const { data, isPending, isError } = useQuery({
    queryFn: () => getMyRegistrations(userInfo?.id),
    queryKey: ["myRegisters", userInfo?.id],
    enabled: !!userInfo?.id,
  });

  const pendingCount = data?.filter((item) => !isApproved(item)).length ?? 0;

  const calenderEvents = data?.map((event) => {
    const start = new Date(event?.data.beginDate);
    const approved = isApproved(event);

    return {
      id: Number(event?.data.id),
      title: approved
        ? event?.data.title
        : `${event?.data.title} (${t("PanelMyEvents.approval.pending")})`,
      date: start.toLocaleDateString("en-CA", {
        timeZone: "Asia/Tehran",
      }),
      startTime: start.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Tehran",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      endTime: "22:00",
      color: approved ? APPROVED_COLOR : PENDING_COLOR,
      description: event?.data.description,
      readOnly: true,
    };
  });

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutEventsPage:
          "The My Events page allows users to view and manage the events they have registered for. Users can: View a list of events they have registered for. Check the admin's approval status for each registration. Open an event's detail page.nRemove an event from their registered events list. Use the available page data to answer questions about the user's event registrations. Do not assume a registration has been approved unless its status indicates that.",
        myEventsList: data?.map((event) => ({
          id: event?.data.id,
          title: event?.data.title,
          description: event?.data.description,
          image: event?.data.image,
          type: event?.data.typeName,
          instructor: event?.data.instructorName,
          date: event?.data.beginDate,
          capacity: event?.data.capacity,
          price: event?.data.cost,
          isPublished: event?.data.isPublished,
          address: event?.data.address,
          meetingLink: event?.data.meetingLink,
          approvalStatus: isApproved(event) ? "approved" : "pending",
        })),
      }),
    );

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch, data]);

  return (
    <div
      className="w-full h-fit py-4 mt-5 flex flex-col gap-5"
      dir={i18n.dir()}
    >
      <div className="my-events w-full lg:p-4">
        <div className="text-3xl"> رویداد های من </div>

        <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

          {!isPending && !isError && calenderEvents?.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: PENDING_COLOR }}
                />
                {t("PanelMyEvents.approval.pending")}
              </span>

              <span className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: APPROVED_COLOR }}
                />
                {t("PanelMyEvents.approval.approved")}
              </span>

              {pendingCount > 0 && (
                <span
                  className="px-3 py-1 rounded-4xl font-semibold text-white"
                  style={{ backgroundColor: PENDING_COLOR }}
                >
                  {t("PanelMyEvents.approval.pendingNotice", {
                    num: pendingCount.toLocaleString(isFa ? "fa-IR" : "en-US"),
                  })}
                </span>
              )}
            </div>
          )}

          <div className="my-events-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("PanelMyEvents.loadingError.text1")}
              </p>
            ) : calenderEvents?.length === 0 ? (
              <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">
                {t("PanelMyEvents.empty")}
              </p>
            ) : (
              <PersianCalendar
                events={calenderEvents ?? []}
                initialView="month"
                editable={false}
                onEventClick={(event) => {
                  navigate(`/events/${event.id}`);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { MyEvents };
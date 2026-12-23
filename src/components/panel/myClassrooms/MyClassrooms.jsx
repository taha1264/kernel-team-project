import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { AppCalendar } from "../../common/calendar/AppCalendar";
import { Loading } from "../../common/loading/Loading";
import { getMySchedual } from "../../../services/api/get-data/GetMySchedual";

const MyClassrooms = () => {
  const { t, i18n } = useTranslation();

  const { data, isPending, isError } = useQuery({
    queryFn: getMySchedual,
    queryKey: ["myClasses"],
  });

  const calenderClassrooms = data?.map((classroom) => {
    const start = new Date(classroom?.startDate);

    return {
      id: classroom?.id,
      title: i18n.resolvedLanguage === "fa" ? "کلاس بی نام" : "Unnamed class",
      date: start.toLocaleDateString("en-CA", {
        timeZone: "Asia/Tehran",
      }),
      startTime: classroom.startTime,
      endTime: classroom.endTime,
      color: "#7367f0",
      readOnly: true,
    };
  });

  return (
    <div
      className="w-full h-fit py-4 mt-5 flex flex-col gap-5"
      dir={i18n.dir()}
    >
      <div className="my-classrooms w-full lg:p-4">
        <div className="text-3xl">{t("panelLayout.PanelNavigates.myClassrooms")}</div>

        <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">

          <div className="my-classrooms-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("PanelMyEvents.loadingError.text1")}
              </p>
            ) : calenderClassrooms?.length === 0 ? (
              <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">
                {t("PanelMyEvents.empty")}
              </p>
            ) : (
              <AppCalendar
                events={calenderClassrooms ?? []}
                onEventClick={(classroom) => {
                  console.log(`/classrooms/${classroom.id}`);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { MyClassrooms };
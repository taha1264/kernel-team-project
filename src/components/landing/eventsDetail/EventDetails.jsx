import { Loading } from "../../common/loading/Loading";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Fragment, useEffect } from "react";
import toast from "react-hot-toast";
import EventDetailContent from "./content/EventDetailContent";
import EventDetailHeader from "./header/EventDetailHeader";
import { useTranslation } from "react-i18next";
import { getEventsDetails } from "../../../services/api/get-data/GetEvents";

const EventDetails = () => {
  const { t } = useTranslation();

  const { id } = useParams();

  const { data, isPending, isError } = useQuery({
    queryKey: ["eventDetails", id],
    queryFn: () => getEventsDetails(id),
  });

  useEffect(() => {
    if (isError) return toast.error(t("comments.genericError"));
    // console.log(data , isPending , isError)
  }, [isPending, isError, data, t]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 [&_*]:max-w-full">
      {isPending ? (
        <Loading />
      ) : (
        <Fragment>
          {/* header */}
          <EventDetailHeader eventData={data} />

          {/* content  */}
          <EventDetailContent eventData={data} />
        </Fragment>
      )}
    </div>
  );
};

export { EventDetails };

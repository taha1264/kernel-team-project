import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";

import ChatLog from "./Chat";
import { TicketSkeleton } from "./TicketSkeleton";
import { getTicketDetails } from "../../../../services/api/get-data/GetTicket";

const TicketsDetails = () => {

  const { t, i18n } = useTranslation()

  const params = useParams();
  const ticketId = params.ticketId;

  const ticketDetails = useQuery({
    queryKey: ["ticketDetails", ticketId],
    queryFn: () => getTicketDetails(ticketId),
    enabled: ticketId ? true : false,
    retry: false,
  });
  const ticketData = ticketDetails?.data;

  return (
    <div className="w-full py-4 mt-5 lg:p-4" dir={i18n.dir()}>
      {ticketDetails.isPending ? (
        <TicketSkeleton />
      ) : ticketData ? (
        <ChatLog ticketData={ticketData} />
      ) : ticketDetails.isError ? (
        <p className="text-xl text-(--color-danger) mx-auto my-20 w-fit">
          {ticketDetails.error?.message ?? t("panelTickets.textError")}
        </p>
      ) : (
        <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">
          {t("panelTickets.text1")}
        </p>
      )}
    </div>
  );
};

export default TicketsDetails;
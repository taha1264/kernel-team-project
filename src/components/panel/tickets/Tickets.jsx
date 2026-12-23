import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter";
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox";
import { ListsPagination } from "../../common/pagination/ListsPagination";
import { ticketGrid } from "../common/listGrid/listGrid";
import { TicketRow } from "./TicketRow";
import { TicketModal } from "./TicketModal";
import { TicketReviewModal } from "./TicketReviewModal";
import { getMyTicketsUser } from "../../../services/api/get-data/GetTicket";
import { Loading } from "../../common/loading/Loading";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useDispatch } from "react-redux";

const Tickets = () => {
  const { t, i18n } = useTranslation();

  const dispatch = useDispatch();

  const { data, isPending, isError } = useQuery({
    queryKey: ["tickets"],
    queryFn: () => getMyTicketsUser(),
  });

  const [searchValue, setSearchValue] = useState("");

  const ticketsList = (data ?? []).filter((item) =>
    item.title?.toLowerCase().includes(searchValue.toLowerCase()),
  );

  const perPage = 5;
  const [pageNumber, setPageNumber] = useState(0);

  const pageCount = Math.ceil(ticketsList.length / perPage);
  const currentTickets = ticketsList.slice(
    pageNumber * perPage,
    (pageNumber + 1) * perPage,
  );

  const handlePageClick = (event) => {
    setPageNumber(event.selected);
  };

  const handleSearchValue = (value) => {
    setSearchValue(value);
    setPageNumber(0);
  };

  const [showAddModal, setShowAddModal] = useState(false);
  const [reviewTicketId, setReviewTicketId] = useState(null);

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutTicketsPage:
          "The My Tickets page allows users to manage their support tickets and communicate with the support team. Users can: View a list of tickets they have created. Search through their tickets. Create a new support ticket. Newly created tickets remain in the pending status until a support agent accepts them. Open a ticket's details to enter a dedicated chat page and communicate with the assigned support agent. Close a ticket once their issue has been resolved or they no longer need support. Rate a ticket after it has been closed. Ticket Status and Rules Pending: The ticket is waiting for a support agent to accept it. Accepted: A support agent has accepted the ticket and can respond to the user. Closed: The ticket has been closed by the user. Neither the user nor the support agent can send further messages in that ticket. Once a ticket is closed, the user can submit a rating for it. Use the available ticket data to answer questions about the user's support tickets. Never assume a ticket has been accepted or closed unless its status indicates that.",
        myTicketsList: data?.map((ticket) => ({
          id: ticket.id,
          title: ticket.problem,
          description: ticket.describe,
          createdAt: ticket.insetDate,
          updatedAt: ticket.updateDate,
          isDone: ticket.isDone,
          supporterId: ticket.supporterId,
          errorId: ticket.errorId,
          ticketTypeId: ticket.ticketTypeId,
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
      <div className="my-tickets w-full lg:p-4">
        <PanelFilterBox title={t("panelTickets.card.text1")}>
          <div className="w-full lg:w-80">
            <PanelSearchFilter
              label={t("panelTickets.search.text1")}
              handleSearchValue={handleSearchValue}
            />
          </div>
        </PanelFilterBox>

        <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">
          <div className="flex justify-end mb-3 lg:mb-4">
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="h-10 px-5 rounded-full bg-(--color-primary) text-white text-sm cursor-pointer"
            >
              {t("panelTickets.card.text4")}
            </button>
          </div>

          <div
            className={`
                            hidden
                            w-full h-13
                            bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                            rounded-2xl
                            ${ticketGrid}
                        `}
          >
            <div>{t("panelTickets.thead.text1")}</div>
            <div>{t("panelTickets.thead.text2")}</div>
            <div>{t("panelTickets.thead.text3")}</div>
            <div>{t("panelTickets.thead.text4")}</div>
            <div></div>
          </div>

          <div className="my-tickets-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("panelTickets.textError")}
              </p>
            ) : currentTickets.length === 0 ? (
              <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">
                {t("panelTickets.textNotFound")}
              </p>
            ) : (
              currentTickets.map((item) => (
                <TicketRow
                  key={item.id}
                  ticket={item}
                  handleReview={setReviewTicketId}
                />
              ))
            )}
          </div>

          <div className="flex justify-center">
            <ListsPagination
              key={searchValue}
              pageCount={pageCount}
              handlePageClick={handlePageClick}
            />
          </div>
        </div>
      </div>

      {showAddModal && (
        <TicketModal handleClose={() => setShowAddModal(false)} />
      )}

      {reviewTicketId && (
        <TicketReviewModal
          ticketId={reviewTicketId}
          handleClose={() => setReviewTicketId(null)}
        />
      )}
    </div>
  );
};

export { Tickets };

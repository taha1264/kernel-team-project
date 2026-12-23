import { Fragment, useEffect, useMemo, useState } from "react";
import { CardsLoading } from "../../../../common/loading/Loading";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setTotalPages } from "../../../../../hooks/redux/PaginationSlice";
import { useTranslation } from "react-i18next";
import { EventsPackage } from "../../../../common/eventsPackage/EventsPackage";
import { getEvents } from "../../../../../services/api/get-data/GetEvents";


  const toDayStart = (value) => {
    if (!value) return null;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return null;

    date.setHours(0, 0, 0, 0);

    return date.getTime();
  };

const EventsList = ({ coursesStyleType }) => {
  const { t } = useTranslation();

  const dispatch = useDispatch();

  const [RowsOfPage] = useState(9);

  const pageNumber = useSelector((state) => state.pagination.pageNumber);

  const searchValue = useSelector((state) => state.eventFilter.searchValue);

  const categoryValue = useSelector((state) => state.eventFilter.categoryValue);

  const fromDate = useSelector((state) => state.eventFilter.fromDate);

  const toDate = useSelector((state) => state.eventFilter.toDate);


  const sortType = useSelector((state) => state.eventFilter?.sortType);

  const { data, isPending, isError } = useQuery({
    queryKey: ["events"],
    queryFn: getEvents,
  });

  useEffect(() => {
    if (isError) toast.error(t("comments.genericError"));
  }, [isError, t]);


  const handlePublished = data?.filter((thisEvent) => thisEvent.isPublished && thisEvent)


  const handleSearch = handlePublished?.filter((thisEvent) =>
  thisEvent.title?.toLowerCase().includes(searchValue.trim().toLowerCase())
)

  const handleCategory = handleSearch?.filter((thisEvent) =>
    categoryValue === "" ? true : thisEvent.typeName === categoryValue
  )

  const handleDate = handleCategory?.filter((thisEvent) =>{
    const from = toDayStart(fromDate)
    const to = toDayStart(toDate)
    const begin = toDayStart(thisEvent.beginDate)

    if (!from && !to) return true
    if (begin === null) return false
    if (from && begin < from) return false
    if (to && begin > to) return false

    return true
  }) 

  const handleSort = useMemo(() => {
    const list = handleDate ?? [];

    if (sortType === "beginDate") {
      return [...list].sort((a, b) => new Date(a.beginDate) - new Date(b.beginDate));
    }

    if (sortType === "cost") {
      return [...list].sort((a, b) => Number(a.cost) - Number(b.cost));
    }

    if (sortType === "capacity") {
      return [...list].sort((a, b) => Number(b.capacity) - Number(a.capacity));
    }

    return list;
  }, [handleDate, sortType]);

  const totalPages = Math.ceil(handleSort.length / RowsOfPage);

  useEffect(() => {
    dispatch(setTotalPages(totalPages));
  }, [totalPages, dispatch]);

  const pageEvents = handleSort.slice(
    (pageNumber - 1) * RowsOfPage,
    pageNumber * RowsOfPage
  );

  return (
    <Fragment>
      {isPending && <CardsLoading count={6} />}
      <div
        className={`
          w-full h-max my-6 
          flex ${coursesStyleType ? "flex-col" : "flex-row"}
          flex-wrap gap-5 
          justify-center items-center
        `}
      >
        {pageEvents.map((news) => (
          <EventsPackage
            key={news?.id}
            newsDetail={news}
            coursesStyleType={coursesStyleType}
          />
        ))}
      </div>
    </Fragment>
  );
};

export { EventsList };

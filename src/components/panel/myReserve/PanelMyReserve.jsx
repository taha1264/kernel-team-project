import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter";
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter";
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox";
import { ListsPagination } from "../../common/pagination/ListsPagination";
import { myReserveGrid } from "../common/listGrid/listGrid";
import { PanelMyReserveRow } from "./PanelMyReserveRow";
import { getCoursesList } from "../../../services/api/get-data/CoursesList";
import { getCourseReserve } from "../../../services/api/get-data/GetCourseReserve";
import { Loading } from "../../common/loading/Loading";
import { useTranslation } from "react-i18next";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useDispatch } from "react-redux";

const PanelMyReserve = () => {
  const { t, i18n } = useTranslation();

  const dispatch = useDispatch();

  const { data, isPending, isError } = useQuery({
    queryKey: ["courseReserve"],
    queryFn: getCourseReserve,
  });

  const coursesList = useQuery({
    queryKey: ["reserveCoursesCost"],
    queryFn: () => getCoursesList({ RowsOfPage: 1000 }),
  });

  const reserveList = (data ?? []).map((item) => ({
    ...item,
    cost:
      item.cost ??
      coursesList.data?.courseFilterDtos?.find(
        (course) => course.courseId === item.courseId,
      )?.cost,
    status: item.accept ? "approved" : "pending",
  }));

  // const reserveList = (data ?? []).map((item) => ({
  //     ...item,
  //     status: item.accept ? "approved" : "pending",
  // }))

  const [statusFilter, setStatusFilter] = useState(null);

  const filteredList = statusFilter
    ? reserveList.filter((item) => item.status === statusFilter)
    : reserveList;

  const perPage = 5;
  const [pageNumber, setPageNumber] = useState(0);

  const pageCount = Math.ceil(filteredList.length / perPage);
  const currentReserves = filteredList.slice(
    pageNumber * perPage,
    (pageNumber + 1) * perPage,
  );

  const handlePageClick = (event) => {
    setPageNumber(event.selected);
  };

  const handleSearchValue = (value) => {
    console.log(value);
  };

  const handleDateValue = (dates) => {
    console.log(dates);
  };

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    setPageNumber(0);
  };

  const handleClearFilter = () => {
    setStatusFilter(null);
    setPageNumber(0);
  };

  const chipClass = (isActive) => `
        h-9 px-4 rounded-full text-sm border-2 cursor-pointer transition-colors
        ${
          isActive
            ? "bg-(--color-primary) border-(--color-primary) text-white"
            : "border-(--color-body) text-(--color-heading) dark:text-white"
        }
    `;

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutMyReservesPage:
          "The My Reservations page allows users to view the courses they have reserved. For each reservation, users can see:Course title and instructor.Course price. Reservation approval status, indicating whether the admin has approved or rejected the reservation. Payment availability. If the reservation is approved by the admin, the user can proceed with payment. Users can also remove courses from their reservations. The page supports searching and filtering reservations by: Course title or keyword. Date. Admin approval status (approved or not approved). Use the provided page data to answer questions about the user's reservations. Remember that reserving a course does not mean the user is enrolled in it. The user must complete the payment after admin approval.",
        myReservesList: data?.map((course) => ({
          id: course.id,
          courseId: course.courseId,
          title: course.courseName,
          instructor: course.teacher,
          image: course.image,
          startDate: course.startDate,
          endDate: course.endDate,
          reservationDate: course.insertDate,
          isApproved: course.accept,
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
      <div className="my-reserved-courses w-full lg:p-4">
        <PanelFilterBox title={t("PanelMyReserve.textTop")}>
          <div className="w-full lg:w-80">
            <PanelSearchFilter
              label={t("PanelMyReserve.top.text1")}
              handleSearchValue={handleSearchValue}
            />
          </div>

          <div className="w-full lg:w-80">
            <PanelDateFilter
              label={t("PanelMyReserve.top.text2")}
              handleDateValue={handleDateValue}
            />
          </div>

          <div className="lg:h-12 flex flex-wrap items-center gap-3">
            <span className="text-(--color-body)">
              {t("PanelMyReserve.top.text3")}
            </span>

            <button
              type="button"
              onClick={() => handleStatusFilter("approved")}
              className={chipClass(statusFilter === "approved")}
            >
              {t("PanelMyReserve.button.text1")}
            </button>

            <button
              type="button"
              onClick={() => handleStatusFilter("pending")}
              className={chipClass(statusFilter === "pending")}
            >
              {t("PanelMyReserve.button.text2")}
            </button>

            {statusFilter && (
              <>
                <div className="w-px h-6 bg-(--color-body3)"></div>

                <button
                  type="button"
                  onClick={handleClearFilter}
                  className="h-9 px-4 rounded-full text-sm border-2 border-red-400 text-red-500 cursor-pointer"
                >
                  {t("PanelMyReserve.button.text3")}
                </button>
              </>
            )}
          </div>
        </PanelFilterBox>

        <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">
          <div
            className={`
                                hidden
                                w-full h-13
                                bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                                rounded-2xl
                            ${myReserveGrid}
                        `}
          >
            <div className="mr-2">#</div>
            <div>{t("PanelMyReserve.content.text1")}</div>
            <div>{t("PanelMyReserve.content.text2")}</div>
            <div>{t("PanelMyReserve.content.text3")}</div>
            <div>{t("PanelMyReserve.content.text4")}</div>
            <div>{t("PanelMyReserve.content.text5")}</div>
            <div></div>
          </div>

          <div className="my-reserved-courses-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("PanelMyReserve.loadingError.text1")}
              </p>
            ) : (
              currentReserves.map((item) => (
                <PanelMyReserveRow key={item.id} reserve={item} />
              ))
            )}
          </div>

          <div className="flex justify-center">
            <ListsPagination
              key={statusFilter}
              pageCount={pageCount}
              handlePageClick={handlePageClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export { PanelMyReserve };

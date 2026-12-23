import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter";
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter";
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox";
import { ListsPagination } from "../../common/pagination/ListsPagination";
import { PanelMyCourseRow } from "./PanelMyCourseRow";
import { gridCols } from "./myCourseGrid";
import { getMyCourses } from "../../../services/api/get-data/GetMyCourses";
import { Loading } from "../../common/loading/Loading";
import { useSearchParams } from "react-router-dom";
import { coursePaymentTwoStep } from "../../../services/api/patch-data/CoursePayment";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useDispatch } from "react-redux";

const PanelMyCourse = () => {
  const { t, i18n } = useTranslation();

  const [searchParams] = useSearchParams();

  const authority = searchParams.get("Authority");

  const status = searchParams.get("Status");

  const reserveId = sessionStorage.getItem("reserveId");

  const queryClient = useQueryClient();

  const perPage = 5;
  const [pageNumber, setPageNumber] = useState(0);

  const dispatch = useDispatch();

  const params = {
    PageNumber: pageNumber + 1,
    RowsOfPage: perPage,
    SortingCol: "DESC",
    SortType: "LastUpdate",
    Query: "",
  };

  const { data, isPending, isError } = useQuery({
    queryKey: ["myCourses", params],
    queryFn: () => getMyCourses(params),
  });

  const currentCourses = data?.listOfMyCourses ?? [];
  const pageCount = Math.ceil((data?.totalCount ?? 0) / perPage);

  const handlePageClick = (event) => {
    setPageNumber(event.selected);
  };

  const handleSearchValue = (value) => {
    console.log(value);
  };

  const handleDateValue = (dates) => {
    console.log(dates);
  };

  // payment
  const coursePaymentStepTwo = useMutation({
    mutationFn: (data) => {
      return coursePaymentTwoStep(data?.reserveId, {
        Authority: data?.authority,
      });
    },
    onSuccess: () => {
      toast.success(t("panelMyCourse.toast.success"));
      queryClient.invalidateQueries({
        queryKey: ["courseReserve", "coursesList"],
      });
      sessionStorage.removeItem("reserveId");
    },
    onError: (error) => {
      toast.error(t("panelMyCourse.toast.error") + error.message);
    },
  });

  useEffect(() => {
    if (coursePaymentStepTwo?.isPending) toast(t("panelMyCourse.content.text"));
  }, [coursePaymentStepTwo]);

  useEffect(() => {
    if (
      authority &&
      reserveId &&
      status === "OK" &&
      !coursePaymentStepTwo?.isPending
    ) {
      coursePaymentStepTwo?.mutate({
        reserveId,
        authority,
      });
      console.log(reserveId);
    }
    // console.log(authority)
  }, [reserveId, authority, status]);

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutMyCoursesPage:
          "The My Courses page displays the courses the user has successfully purchased and paid for. The user can: View their purchased courses. Search through their courses by title or keyword. Filter their courses by date. The current page data contains information about the user's purchased courses, including their titles, instructors, descriptions, prices, and last update dates. Use the provided page data to answer questions about the user's courses. Only refer to courses included in the provided data. Never assume that unpaid or pending courses are purchased courses.",
				myCoursesList: data?.listOfMyCourses.map((course) => ({
          id: course.courseId,
          title: course.courseTitle,
          instructor: course.fullName,
          description: course.desc,
          price: course.cost,
          image: course.tumbImageAddress,
          lastUpdate: course.lastUpdate,
          paymentStatus: course.paymentStatus,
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
      <div className="all-of-my-courses-page w-full lg:p-4">
        <PanelFilterBox title={t("panelMyCourse.textTop")}>
          <div className="w-full lg:w-80">
            <PanelSearchFilter
              label={t("panelMyCourse.top.text1")}
              handleSearchValue={handleSearchValue}
            />
          </div>

          <div className="w-full lg:w-80">
            <PanelDateFilter
              label={t("panelMyCourse.top.text2")}
              handleDateValue={handleDateValue}
            />
          </div>
        </PanelFilterBox>

        <div className="w-full bg-white dark:bg-gray-900 rounded-2xl p-3 lg:p-4 mt-5">
          <div
            className={`
                            hidden
                            w-full h-13
                            bg-(--color-background2) dark:bg-(--color-primary-soft) text-(--color-body)
                            rounded-2xl
                            ${gridCols}
                        `}
          >
            <div className="mr-2">#</div>
            <div>{t("panelMyCourse.content.text1")}</div>
            <div>{t("panelMyCourse.content.text2")}</div>
            <div>{t("panelMyCourse.content.text3")}</div>
            <div>{t("panelMyCourse.content.text4")}</div>
            <div>{t("panelMyCourse.content.text5")}</div>
            <div></div>
          </div>

          <div className="my-courses-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("panelMyCourse.loadingError.text1")}
              </p>
            ) : currentCourses.length === 0 ? (
              <p className="text-lg text-(--color-body) mx-auto my-20 w-fit">
                {t("panelMyCourse.loadingError.text2")}
              </p>
            ) : (
              currentCourses.map((item) => (
                <PanelMyCourseRow key={item.id} course={item} />
              ))
            )}
          </div>

          <div className="flex justify-center">
            <ListsPagination
              pageCount={pageCount}
              handlePageClick={handlePageClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export { PanelMyCourse };

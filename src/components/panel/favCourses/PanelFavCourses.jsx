import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter";
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter";
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox";
import { ListsPagination } from "../../common/pagination/ListsPagination";
import { favCoursesGrid } from "../common/listGrid/listGrid";
import { PanelFavCourseRow } from "../../panel/favCourses/PanelFavCourseRow";
import { Loading } from "../../common/loading/Loading";
import { getMyFavoriteCourses } from "../../../services/api/get-data/GetMyFavoriteCourses";
import { useTranslation } from "react-i18next";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useDispatch } from "react-redux";

const PanelFavCourses = () => {
  const { t, i18n } = useTranslation();

	const dispatch = useDispatch()

  const { data, isPending, isError } = useQuery({
    queryKey: ["favCourses"],
    queryFn: getMyFavoriteCourses,
  });

  const courseList = data?.favoriteCourseDto ?? [];

  const perPage = 5;
  const [pageNumber, setPageNumber] = useState(0);

  const pageCount = Math.ceil(courseList.length / perPage);
  const currentCourses = courseList.slice(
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

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutFavoriteCoursesPage: "The Favorite Courses page displays the courses that the user has added to their favorites. Users can: - View their favorite courses. - See course information, including title, instructor, description, price, image, and last update date. This page is read-only from the AI assistant's perspective. Do not perform any actions on this page, including opening course details, removing favorites, or reserving courses. Use the provided page data to answer questions about the user's favorite courses. Only refer to courses included in the provided data.",
				favoriteCoursesList: data?.favoriteCourseDto?.map((course) => ({
          id: course.courseId,
          favoriteId: course.favoriteId,
          title: course.courseTitle,
          instructor: course.teacheName,
          description: course.course?.describe,
          price: course.cost,
          image: course.imageAddress,
          lastUpdate: course.lastUpdate,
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
      <div className="my-fav-curses-page w-full lg:p-4">
        <PanelFilterBox title={t("panelFavCourses.textTop")}>
          <div className="w-full lg:w-80">
            <PanelSearchFilter
              label={t("panelFavCourses.top.text1")}
              handleSearchValue={handleSearchValue}
            />
          </div>

          <div className="w-full lg:w-80">
            <PanelDateFilter
              label={t("panelFavCourses.top.text2")}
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
                            ${favCoursesGrid}
                        `}
          >
            <div className="mr-2">#</div>
            <div>{t("panelFavCourses.content.text1")}</div>
            <div>{t("panelFavCourses.content.text2")}</div>
            <div>{t("panelFavCourses.content.text3")}</div>
            <div>{t("panelFavCourses.content.text4")}</div>
            <div></div>
          </div>

          <div className="my-fav-curses-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("panelFavCourses.loadingError.text1")}
              </p>
            ) : currentCourses.length === 0 ? (
              <p className="text-lg text-(--color-body) mx-auto my-20 w-fit">
                {t("panelFavCourses.loadingError.text2")}
              </p>
            ) : (
              currentCourses.map((item) => (
                <PanelFavCourseRow key={item.id} course={item} />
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

export { PanelFavCourses };

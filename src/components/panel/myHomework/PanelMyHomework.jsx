import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter";
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox";
import { ListsPagination } from "../../common/pagination/ListsPagination";
import { myHomeworkGrid } from "../common/listGrid/listGrid";
import { PanelMyHomeworkRow } from "./PanelMyHomeworkRow";
import { getStudentHomework } from "../../../services/api/get-data/GetStudentHomework";
import { Loading } from "../../common/loading/Loading";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useDispatch } from "react-redux";

const PanelMyHomework = () => {
  const { t, i18n } = useTranslation();

  const dispatch = useDispatch();

  const { data, isPending, isError } = useQuery({
    queryKey: ["studentHomework"],
    queryFn: getStudentHomework,
  });

  const [searchValue, setSearchValue] = useState("");

  const homeworkList = [...(data ?? [])]
    .sort((a, b) => new Date(b.homeWorkDate) - new Date(a.homeWorkDate))
    .filter((item) =>
      item.hwTitle?.toLowerCase().includes(searchValue.toLowerCase()),
    );

  const perPage = 5;
  const [pageNumber, setPageNumber] = useState(0);

  const pageCount = Math.ceil(homeworkList.length / perPage);
  const currentHomework = homeworkList.slice(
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

  // giving the details to ai
  useEffect(() => {
    dispatch(
      setCurrentContent({
        aboutMyAssignmentsPage:
          "The My Assignments page allows users to view and manage their assignments. Users can: View a list of their assignments. See each assignment's title, description, and the course group it belongs to. Open an assignment's details in a modal. ,Upload and submit assignment files to their instructor. Users can open an assignment's details by clicking on it, which displays a modal. Users can upload and submit assignment files to their instructor.",
        myAssignmentList: data?.map((assignment) => ({
          id: assignment.homeWorkId,
          title: assignment.hwTitle,
          description: assignment.hwDescribe,
          groupName: assignment.groupName,
          date: assignment.homeWorkDate,
          courseStudentId: assignment.courseStudentId,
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
      <div className="my-homework w-full lg:p-4">
        <PanelFilterBox title={t("PanelMyHomework.textTop")}>
          <div className="my-homework-search w-full lg:w-80">
            <PanelSearchFilter
              label={t("PanelMyHomework.top.text1")}
              handleSearchValue={handleSearchValue}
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
                            ${myHomeworkGrid}
                        `}
          >
            <div>{t("PanelMyHomework.content.text1")}</div>
            <div>{t("PanelMyHomework.content.text2")}</div>
            <div>{t("PanelMyHomework.content.text3")}</div>
            <div>{t("PanelMyHomework.content.text4")}</div>
            <div></div>
          </div>

          <div className="my-homework-list flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("PanelMyHomework.loadingError.text1")}
              </p>
            ) : currentHomework.length === 0 ? (
              <p className="text-xl text-(--color-body) mx-auto my-20 w-fit">
                {t("PanelMyHomework.empty")}
              </p>
            ) : (
              currentHomework.map((item) => (
                <PanelMyHomeworkRow key={item.homeWorkId} homework={item} />
              ))
            )}
          </div>

          <div className="my-homework-pagination flex justify-center">
            <ListsPagination
              key={searchValue}
              pageCount={pageCount}
              handlePageClick={handlePageClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export { PanelMyHomework };

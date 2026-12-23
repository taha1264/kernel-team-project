import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PanelSearchFilter } from "../common/searchFilter/PanelSearchFilter";
import { PanelDateFilter } from "../common/dateFilter/PanelDateFilter";
import { PanelFilterBox } from "../common/filterBox/PanelFilterBox";
import { ListsPagination } from "../../common/pagination/ListsPagination";
import { PanelFavNewsRow } from "./PanelFavNewsRow";
import { favNewsGrid } from "../common/listGrid/listGrid";
import { getMyFavoriteNews } from "../../../services/api/get-data/GetMyFavoriteNews";
import { Loading } from "../../common/loading/Loading";
import { useTranslation } from "react-i18next";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";
import { useDispatch } from "react-redux";

const PanelFavNews = () => {
  const { t, i18n } = useTranslation();

  const dispatch = useDispatch();

  const { data, isPending, isError } = useQuery({
    queryKey: ["favNews"],
    queryFn: getMyFavoriteNews,
  });

  const newsList = data?.myFavoriteNews ?? [];

  const perPage = 5;
  const [pageNumber, setPageNumber] = useState(0);

  const pageCount = Math.ceil(newsList.length / perPage);
  const currentNews = newsList.slice(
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
        aboutFavoriteNewsPage:
          "The Favorite News page displays the news articles and posts that the user has added to their favorites. Users can: View their favorite news articles. Open an article's detail page. Remove an article from their favorites. This page is read-only from the AI assistant's perspective.  Do not perform any actions on this page, including opening article details or removing favorites. Use the provided page data to answer questions about the user's favorite articles. Only refer to articles included in the provided data.",
        favoriteNewsList: data?.myFavoriteNews?.map((news) => ({
          id: news.newsId,
          favoriteId: news.favoriteId,
          title: news.title,
          author: news.auther,
          image: news.currentImageAddressTumb,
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
      <div className="w-full lg:p-4">
        <PanelFilterBox title={t("panelFavNews.textTop")}>
          <div className="w-full lg:w-80">
            <PanelSearchFilter
              label={t("panelFavNews.top.text1")}
              handleSearchValue={handleSearchValue}
            />
          </div>

          <div className="w-full lg:w-80">
            <PanelDateFilter
              label={t("panelFavNews.top.text2")}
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
                            ${favNewsGrid}
                        `}
          >
            <div className="mr-2">#</div>
            <div>{t("panelFavNews.content.text1")}</div>
            <div>{t("panelFavNews.content.text2")}</div>
            <div>{t("panelFavNews.content.text3")}</div>
            <div>{t("panelFavNews.content.text4")}</div>
            <div></div>
          </div>

          <div className="flex flex-col gap-3 lg:gap-2 lg:mt-4">
            {isPending ? (
              <Loading />
            ) : isError ? (
              <p className="text-3xl text-(--color-danger) mx-auto my-20 w-fit">
                {t("panelFavNews.loadingError.text1")}
              </p>
            ) : currentNews.length === 0 ? (
              <p className="text-lg text-(--color-body) mx-auto my-20 w-fit">
                {t("panelFavNews.loadingError.text2")}
              </p>
            ) : (
              currentNews.map((item) => (
                <PanelFavNewsRow key={item.id} news={item} />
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

export { PanelFavNews };

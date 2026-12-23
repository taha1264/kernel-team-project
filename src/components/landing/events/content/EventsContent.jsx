import { useEffect, useState } from "react";
import { EventsList } from "./EventsList/EventsList";
import { EventsSort } from "./sort/EventsSort";
import { EventsPagination } from "./pagination/EventsPagination";
import { EventsFilter } from "./filter/EventsFilter";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { resetEventFilters } from "../../../../hooks/redux/EventFilterSlice";

const EventsContent = () => {
  const { i18n } = useTranslation();

  const dispatch = useDispatch();

  const [coursesStyleType, setCoursesStyleType] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1180px)");

    const handleResponsive = (event) => {
      if (event.matches) {
        setCoursesStyleType(false);
      }
    };

    handleResponsive(media);

    media.addEventListener("change", handleResponsive);

    return () => {
      media.removeEventListener("change", handleResponsive);
    };
  }, [coursesStyleType]);

  useEffect(() => {
    return () => {
      dispatch(resetEventFilters());
    };
  }, [dispatch]);

  return (
    <div
      className="w-[96%] h-fit py-5 flex justify-center gap-5 rounded-4xl border-4 border-(--color-Footer) mx-auto relative"
      dir={i18n.dir()}
    >
      {/* right */}
      <div id="coursesWrapper" className="w-[77%]">
        {/* sort */}
        <EventsSort
          coursesStyleType={coursesStyleType}
          setCoursesStyleType={setCoursesStyleType}
        />

        {/* courses list */}
        <EventsList coursesStyleType={coursesStyleType} />

        {/* pagination */}
        <EventsPagination />
      </div>

      {/* left */}
      <EventsFilter />
    </div>
  );
};

export { EventsContent };
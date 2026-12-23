import { useQueries } from "@tanstack/react-query";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { getCoursesFilterPage } from "../../../services/api/get-data/CoursesDetail";
import { CompareHeader } from "./header/CompareHeader";
import { CompareTable } from "./table/CompareTable";
import { CompareCourseSelect } from "./select/CompareCourseSelect";
import {
  clearCurrentContent,
  setCurrentContent,
} from "../../../hooks/redux/CurrentContentSlice";

const MAX_COMPARE = 4;

const Compare = () => {
  const { t, i18n } = useTranslation();

  const { firstId, secondId } = useParams();
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showSelect, setShowSelect] = useState(false);

  const queryIds = searchParams.get("ids") ?? "";
  const ids = useMemo(() => {
    const fromPath = [firstId, secondId].filter(Boolean);
    const fromQuery = queryIds.split(",").filter(Boolean);
    return [...new Set([...fromPath, ...fromQuery])].slice(0, MAX_COMPARE);
  }, [firstId, secondId, queryIds]);

  const updateIds = (nextIds) => {
    navigate(
      nextIds.length ? `/compare?ids=${nextIds.join(",")}` : "/compare",
      { replace: true },
    );
  };

  const handleAdd = (id) => {
    if (ids.includes(id) || ids.length >= MAX_COMPARE) return;
    updateIds([...ids, id]);
    setShowSelect(false);
  };

  const handleRemove = (id) => updateIds(ids.filter((item) => item !== id));

  const results = useQueries({
    queries: ids.map((id) => ({
      queryKey: ["courseDetail", id],
      queryFn: () => getCoursesFilterPage({ CourseId: id }),
    })),
  });

  const items = ids.map((id, index) => ({
    id,
    course: results[index]?.data,
    isPending: results[index]?.isPending,
    isError: results[index]?.isError,
  }));

  const loadedCourses = items.map((item) => item.course).filter(Boolean);
  const aiKey = loadedCourses.map((course) => course.courseId).join(",");
  const hasError = items.some((item) => item.isError);

  useEffect(() => {
    if (loadedCourses.length === 0) return;

    dispatch(
      setCurrentContent({
        type: "courseComparison",
        courses: loadedCourses.map((course) => ({
          id: course.courseId,
          title: course.title,
          miniDescribe: course.miniDescribe,
          price: course.cost,
          level: course.courseLevelName,
          technology: course.technology,
          startDate: course.startTime,
          endDate: course.endTime,
          studentCount: course.studentCount,
          technologyList: course.courseTech,
        })),
      }),
    );

    return () => {
      dispatch(clearCurrentContent());
    };
  }, [dispatch, aiKey]);

  useEffect(() => {
    if (hasError) toast.error(t("compare.error"));
  }, [hasError, t]);

  const canAdd = ids.length < MAX_COMPARE;
  const columnCount = ids.length + (canAdd ? 1 : 0);
  const gridStyle = {
    gridTemplateColumns: `repeat(${columnCount}, minmax(210px, 1fr))`,
  };

  return (
    <div
      dir={i18n.dir()}
      className="max-w-6xl mx-auto px-4 py-8 flex flex-col gap-8 [&_*]:max-w-full"
    >
      <h1 className="text-3xl text-center">{t("compare.title")}</h1>

      {ids.length === 0 && (
        <p className="text-center text-(--color-body)">{t("compare.emptyHint")}</p>
      )}

      <div className="w-full overflow-x-auto rounded-3xl border-2 border-gray-200 dark:border-gray-700 bg-(--color-Footer) dark:bg-gray-900">
        <div style={{ minWidth: columnCount * 210 }}>
          <CompareHeader
            items={items}
            canAdd={canAdd}
            gridStyle={gridStyle}
            onAdd={() => setShowSelect(true)}
            onRemove={handleRemove}
          />

          {loadedCourses.length > 0 && (
            <CompareTable
              items={items}
              canAdd={canAdd}
              gridStyle={gridStyle}
            />
          )}
        </div>
      </div>

      {!canAdd && (
        <p className="text-sm text-center text-(--color-body)">
          {t("compare.maxReached", { count: MAX_COMPARE })}
        </p>
      )}

      <button
        type="button"
        onClick={() => navigate("/courses")}
        className="w-fit px-6 py-2 rounded-4xl bg-(--color-primary) text-white cursor-pointer"
      >
        {t("compare.back")}
      </button>

      <CompareCourseSelect
        showModal={showSelect}
        selectedIds={ids}
        onClose={() => setShowSelect(false)}
        onSelect={handleAdd}
      />
    </div>
  );
};

export { Compare };
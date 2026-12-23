import { EventsBottomPart } from "./bottomPart/EventsBottomPart";
import { EventsUpperPart } from "./upperPart/EventsUpperPart";

const EventsPackage = ({ newsDetail, coursesStyleType }) => {
  const {
    id,
    title,
    image,
    typeName,
    instructorName,
    beginDate,
    capacity,
    cost,
    description,
  } = newsDetail;

  const now = new Date()
  now.setHours(0, 0, 0, 0)

  const startDate = new Date(beginDate)
  startDate.setHours(0, 0, 0, 0)

  const eventStatus = now < startDate ? "پیش رو" : now.getTime() === startDate.getTime() ? "درحال برگزاری" : "برگزار شده"

  const upperProps = {
    picture: image,
    typeName: typeName,
    status: eventStatus,
  };

  const bottomProps = {
    id: id,
    title: title,
    instructorName: instructorName,
    time: beginDate,
    capacity: capacity,
    cost: cost,
    description: description,
  };

  return (
    <div
      className={`
				transition-all
				flex ${coursesStyleType ? "flex-row w-220 pl-2" : "flex-col w-80 pb-2"}
				items-center justify-center gap-3 
				bg-(--color-Footer) dark:bg-(--color-body2) 
				rounded-3xl overflow-hidden group
			`}
    >
      {/* upper part */}
      <EventsUpperPart
        upperProps={upperProps}
        coursesStyleType={coursesStyleType}
      />

      {/* bottom part */}
      <EventsBottomPart
        bottomProps={bottomProps}
        coursesStyleType={coursesStyleType}
      />
    </div>
  );
};

export { EventsPackage };

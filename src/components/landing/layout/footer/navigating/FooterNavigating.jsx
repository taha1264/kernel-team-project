import { Link } from "react-router-dom";

const FooterNavigating = ({ guideProps }) => {
  const {
    title,
    firstLinkTitle,
    firstLinkTo,
    secondLinkTitle,
    secondLinkTo,
    thirdLinkTitle,
    thirdLinkTo,
  } = guideProps;

  const handleNavClick = () => {
    document.getElementById("head-of-layout")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="flex flex-col gap-4 text-lg font-semibold order-3">
      {/* title */}
      <h1 className="text-[#787878] mb-5"> {title} </h1>

      {/* first link */}
      <Link onClick={handleNavClick} to={firstLinkTo}> {firstLinkTitle} </Link>

      {/* second link */}
      <Link onClick={handleNavClick} to={secondLinkTo}> {secondLinkTitle} </Link>

      {/* third link */}
      <Link onClick={handleNavClick} to={thirdLinkTo}> {thirdLinkTitle} </Link>
    </div>
  );
};

export { FooterNavigating };

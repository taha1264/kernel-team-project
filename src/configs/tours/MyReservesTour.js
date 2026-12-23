import i18n from "../../i18n";

export const myReservesSteps = () => [
	{
		selector: ".my-reserved-courses",
		content: i18n.t("tour.myReserves.page"),
	},
	{
		selector: ".my-reserved-courses-list",
		content: i18n.t("tour.myReserves.list"),
	},
];
import i18n from "../../i18n";
import { filterStepsByDevice } from "./tourUtils";

export const myHomeworkSteps = () =>
	filterStepsByDevice([
		{
			selector: ".my-homework",
			content: i18n.t("PanelMyHomework.tour.intro"),
		},
		{
			selector: ".my-homework-search",
			desktopOnly: true,
			content: i18n.t("PanelMyHomework.tour.search"),
		},
		{
			selector: ".my-homework-list",
			content: i18n.t("PanelMyHomework.tour.list"),
		},
		{
			selector: ".my-homework-list",
			content: i18n.t("PanelMyHomework.tour.actions"),
		},
		{
			selector: ".my-homework-pagination",
			content: i18n.t("PanelMyHomework.tour.pagination"),
		},
	]);
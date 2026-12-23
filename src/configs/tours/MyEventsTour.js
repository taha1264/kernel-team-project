import i18n from "../../i18n";
import { filterStepsByDevice } from "./tourUtils";

export const myEventsSteps = () =>
	filterStepsByDevice([
		{
			selector: ".my-events",
			content: i18n.t("PanelMyEvents.tour.intro"),
		},
		{
			selector: ".my-events-search",
			desktopOnly: true,
			content: i18n.t("PanelMyEvents.tour.search"),
		},
		{
			selector: ".my-events-list",
			content: i18n.t("PanelMyEvents.tour.list"),
		},
		{
			selector: ".my-events-pagination",
			content: i18n.t("PanelMyEvents.tour.pagination"),
		},
	]);
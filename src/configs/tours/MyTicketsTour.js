import i18n from "../../i18n";

export const myTicketsSteps = () => [
	{
		selector: ".my-tickets-list-page",
		content: i18n.t("tour.tickets.page"),
	},
	{
		selector: ".add-ticket-btn",
		content: i18n.t("tour.tickets.addBtn"),
	},
	{
		selector: ".my-tickets-list-and-details",
		content: i18n.t("tour.tickets.list"),
	},
];
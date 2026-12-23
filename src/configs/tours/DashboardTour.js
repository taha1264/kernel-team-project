import i18n from "../../i18n";

export const dashboardSteps = () => [
	{
		selector: ".panel-layout-header",
		content: i18n.t("tour.dashboard.header"),
	},
	{
		selector: ".handle-notice-btn",
		content: i18n.t("tour.dashboard.notice"),
	},
	{
		selector: ".handle-tour-btn",
		content: i18n.t("tour.dashboard.tourBtn"),
	},
	{
		selector: ".panel-layout-navigates",
		content: i18n.t("tour.dashboard.navigates"),
	},
	{
		selector: ".your-progress",
		content: i18n.t("tour.dashboard.progress"),
	},
	{
		selector: ".go-to-edit-with-progress-bar",
		content: i18n.t("tour.dashboard.editProgress"),
	},
	{
		selector: ".your-comments",
		content: i18n.t("tour.dashboard.comments"),
	},
	{
		selector: ".see-more-comments-from-dashboard",
		content: i18n.t("tour.dashboard.moreComments"),
	},
	{
		selector: ".dashboard-courses",
		content: i18n.t("tour.dashboard.courses"),
	},
	{
		selector: ".dashboard-courses-see-more",
		content: i18n.t("tour.dashboard.moreCourses"),
	},
];
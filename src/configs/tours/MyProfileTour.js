import i18n from "../../i18n";

export const myProfileSteps = (navigate) => [
	{
		selector: ".my-profile-info-page",
		content: i18n.t("tour.profile.info"),
	},
	{
		selector: ".panel-profile-pic",
		content: i18n.t("tour.profile.pic"),
	},
	{
		selector: ".navigate-to-add-picture-to-profile",
		content: i18n.t("tour.profile.addPic"),
	},
	{
		selector: ".panel-my-important-info",
		content: i18n.t("tour.profile.important"),
	},
	{
		selector: ".panel-profile-navigates",
		content: i18n.t("tour.profile.navigates"),
	},
	{
		selector: ".panel-my-edit-profile",
		content: i18n.t("tour.profile.editProfile"),
		action: () => {
			navigate("/panel/profile/editProfile");
		},
	},
	{
		selector: ".panel-profile-process-in-edit",
		content: i18n.t("tour.profile.process"),
	},
	{
		selector: ".panel-my-edit-pic",
		content: i18n.t("tour.profile.editPic"),
		action: () => {
			navigate("/panel/profile/profilePicture");
		},
	},
	{
		selector: ".panel-profile-navigates",
		content: i18n.t("tour.profile.locationIncomplete"),
		action: () => {
			navigate("/panel/profile/editProfile");
		},
	},
	{
		selector: ".panel-profile-navigates",
		content: i18n.t("tour.profile.linksIncomplete"),
		action: () => {
			navigate("/panel/profile/editProfile");
		},
	},
];

export const myProfileStepsComplete = (navigate) => [
	{
		selector: ".my-profile-info-page",
		content: i18n.t("tour.profile.info"),
	},
	{
		selector: ".panel-profile-pic",
		content: i18n.t("tour.profile.pic"),
	},
	{
		selector: ".navigate-to-add-picture-to-profile",
		content: i18n.t("tour.profile.addPic"),
	},
	{
		selector: ".panel-my-important-info",
		content: i18n.t("tour.profile.important"),
	},
	{
		selector: ".panel-profile-navigates",
		content: i18n.t("tour.profile.navigates"),
	},
	{
		selector: ".panel-my-edit-profile",
		content: i18n.t("tour.profile.editProfile"),
		action: () => {
			navigate("/panel/profile/editProfile");
		},
	},
	{
		selector: ".panel-profile-process-in-edit",
		content: i18n.t("tour.profile.process"),
	},
	{
		selector: ".panel-my-edit-pic",
		content: i18n.t("tour.profile.editPic"),
		action: () => {
			navigate("/panel/profile/profilePicture");
		},
	},
	{
		selector: ".panel-my-edit-loc",
		content: i18n.t("tour.profile.locationComplete"),
		action: () => {
			navigate("/panel/profile/profileLocation");
		},
	},
	{
		selector: ".panel-my-edit-links",
		content: i18n.t("tour.profile.linksComplete"),
		action: () => {
			navigate("/panel/profile/profileLinks");
		},
	},
];
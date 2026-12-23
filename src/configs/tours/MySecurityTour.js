import i18n from "../../i18n";

export const mySecuritySteps = () => [
	{
		selector: ".panel-security-page",
		content: i18n.t("tour.security.page"),
	},
	{
		selector: ".panel-change-pass",
		content: i18n.t("tour.security.changePass"),
	},
	{
		selector: ".panel-two-step-setting",
		content: i18n.t("tour.security.twoStep"),
	},
];
import i18n from "../../i18n";

export const getErrorMessage = (error) =>
    error?.response?.status === 401
        ? i18n.t("common.notLoggedIn")
        : error?.message;
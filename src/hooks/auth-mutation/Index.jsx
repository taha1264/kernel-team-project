import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";

const useAuthMutation = ({ mutationFn, successMessage, onSuccess, onError, ...rest }) => {
    const { t } = useTranslation();
    const [errorMessage, setErrorMessage] = useState("");

    const mutation = useMutation({
        mutationFn,
        ...rest,
        onMutate: (variables) => {
            setErrorMessage("");
            return rest.onMutate?.(variables);
        },
        onSuccess: (res, variables, ctx) => {
            setErrorMessage("");
            const msg = typeof successMessage === "function"
                ? successMessage(res, variables)
                : successMessage;
            if (msg) toast.success(msg);
            onSuccess?.(res, variables, ctx);
        },
        onError: (error, variables, ctx) => {
            const data = error?.response?.data;
            const msg =
                data?.message ||
                data?.title ||
                (typeof data === "string" ? data : "") ||
                (error?.response ? t("auth.messages.genericError") : t("auth.messages.noConnection"));
            setErrorMessage(msg);
            onError?.(error, variables, ctx);
        },
    });

    return { ...mutation, errorMessage };
};

export default useAuthMutation;
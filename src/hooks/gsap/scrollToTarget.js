import { getLenis } from "./useSmoothScroll";

const scrollToTarget = (id, offset = 0) => {
    const el = document.getElementById(id);
    if (!el) return;

    const lenis = getLenis();
    if (lenis) {
        lenis.scrollTo(el, { offset });
    } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
};

export { scrollToTarget };
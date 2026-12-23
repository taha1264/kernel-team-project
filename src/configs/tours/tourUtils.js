const isDesktop = () =>
	typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

export const filterStepsByDevice = (steps) =>
	steps
		.filter((step) => !step.desktopOnly || isDesktop())
		.map((step) => {
			const cleanStep = { ...step };
			delete cleanStep.desktopOnly;
			return cleanStep;
		});
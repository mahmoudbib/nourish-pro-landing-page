// Career stage tab navigation
const careerTabs = Array.from(document.querySelectorAll(".career-tab"));
const careerPanels = careerTabs
    .map((tab) => document.getElementById(tab.dataset.target))
    .filter(Boolean);

function updateActiveTab(panelId) {
    careerTabs.forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.target === panelId);
    });
}

careerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const targetId = tab.dataset.target;
        const targetPanel = document.getElementById(targetId);

        if (!targetPanel) return;

        updateActiveTab(targetId);
        targetPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    });
});

function detectActivePanel() {
    const screenCenter = window.innerHeight / 2;
    const visiblePanels = careerPanels.filter((panel) => {
        const { top, bottom } = panel.getBoundingClientRect();
        return bottom > 0 && top < window.innerHeight;
    });

    if (visiblePanels.length === 0) return;

    const closestPanel = visiblePanels.reduce((closest, panel) => {
        const panelCenter = panel.getBoundingClientRect().top + panel.offsetHeight / 2;
        const closestCenter = closest.getBoundingClientRect().top + closest.offsetHeight / 2;

        return Math.abs(panelCenter - screenCenter) < Math.abs(closestCenter - screenCenter)
            ? panel
            : closest;
    });

    updateActiveTab(closestPanel.id);
}

window.addEventListener("scroll", detectActivePanel, { passive: true });
window.addEventListener("load", detectActivePanel);
window.addEventListener("resize", detectActivePanel);

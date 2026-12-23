const events = [];
let installed = false;
const enqueue = (event) => {
    events.push(event);
    if (events.length > 32)
        events.shift();
};
export const install = () => {
    if (installed || typeof window === "undefined" || typeof document === "undefined")
        return;
    installed = true;
    document.addEventListener("visibilitychange", () => {
        enqueue(document.visibilityState === "visible" ? "FOREGROUND" : "HIDDEN");
    });
    window.addEventListener("pagehide", () => enqueue("PAGEHIDE"));
    window.addEventListener("pageshow", () => enqueue("RESTORED"));
    window.addEventListener("focus", () => enqueue("FOREGROUND"));
    enqueue("POPUP_REOPENED");
};
export const takeEvent = () => events.shift() ?? null;

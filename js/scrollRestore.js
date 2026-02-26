document.addEventListener("DOMContentLoaded", () => {

    // Restore scroll position if saved
    const savedScroll = sessionStorage.getItem("homeScrollPosition");
    if (savedScroll) {
        window.scrollTo({
        top: parseInt(savedScroll),
        behavior: "smooth"
    });
        sessionStorage.removeItem("homeScrollPosition");
    }

    // Save scroll position before leaving page
    window.addEventListener("beforeunload", () => {
        sessionStorage.setItem("homeScrollPosition", window.scrollY);
    });

});
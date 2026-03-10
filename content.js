const allowedPaths = ["/", "/feed/subscriptions"];
const currentPath = window.location.pathname;

if (allowedPaths.includes(currentPath)) {
  function findAndClickAllMuteButtons() {
    const checkInterval = setInterval(() => {
      const allButtons = document.querySelectorAll(
        "button[aria-label], button[title]",
      );
      let clickedCount = 0;

      allButtons.forEach((button) => {
        const ariaLabel = button.getAttribute("aria-label") || "";
        const title = button.getAttribute("title") || "";

        if (
          ariaLabel === "Mute" ||
          title === "Mute" ||
          title === "Unmute" ||
          ariaLabel === "Unmute"
        ) {
          setTimeout(() => {
            button.click();
          }, 150);
          clickedCount++;
        }
      });

      if (clickedCount > 0) {
        clearInterval(checkInterval);
      }
    }, 100);
  }

  findAndClickAllMuteButtons();
}

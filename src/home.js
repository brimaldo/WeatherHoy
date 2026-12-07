function attachSearchListener(inputElement, onSearchSubmit) {
    inputElement.addEventListener("keydown", async(e) =>{
        if (e.key == "Enter") {
            const city = inputElement.value.trim();
            if (!city) return;

            try {
                await onSearchSubmit(city);
            } catch (error) {
                console.error("Failed to fetch weather", error);
            }
        }
    });
}

export function loadHome(onSearchSubmit) {
    const glassCard = document.createElement("div");
    glassCard.classList.add("glass-card");

    const title = document.createElement("h1");
    title.classList.add("page-title");
    title.textContent = "Type in a location to see the weather.";

    const searchBar = document.createElement("input");
    searchBar.classList.add("main-search-bar", "input");
    searchBar.placeholder = "Enter city...";

    attachSearchListener(searchBar, onSearchSubmit);

    glassCard.appendChild(title);
    glassCard.appendChild(searchBar);

    const existingInput = document.querySelector(".input");
    if (existingInput) {
        attachSearchListener(existingInput, onSearchSubmit);
    }

    return glassCard;
}
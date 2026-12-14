const filterForm = document.querySelector("[data-story-filters]");
const storyList = document.querySelector("[data-story-list]");

if (filterForm && storyList) {
  const searchInput = filterForm.querySelector("#story-search");
  const themeSelect = filterForm.querySelector("#theme-filter");
  const levelSelect = filterForm.querySelector("#level-filter");
  const count = document.querySelector("[data-results-count]");
  const emptyState = document.querySelector("[data-empty-state]");
  const cards = [...storyList.querySelectorAll("[data-story-card]")];

  const addOptions = (select, values, placeholder) => {
    const firstOption = select.options[0];
    firstOption.textContent = placeholder;

    [...new Map(values.filter(({ value }) => value).map((option) => [option.value, option])).values()]
      .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"))
      .forEach(({ value, label }) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
      });
  };

  addOptions(
    themeSelect,
    cards.map((card) => ({
      value: card.dataset.theme,
      label: card.dataset.themeLabel
    })),
    "Todos os temas"
  );
  addOptions(
    levelSelect,
    cards.map((card) => ({
      value: card.dataset.level,
      label: card.dataset.level
    })),
    "Todos os níveis"
  );

  const normalize = (value) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");

  const updateResults = () => {
    const query = normalize(searchInput.value.trim());
    const theme = themeSelect.value;
    const level = levelSelect.value;
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches =
        (!query || normalize(card.textContent).includes(query)) &&
        (!theme || card.dataset.theme === theme) &&
        (!level || card.dataset.level === level);

      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    count.textContent = `${visibleCount} ${visibleCount === 1 ? "história encontrada" : "histórias encontradas"}`;
    emptyState.hidden = visibleCount > 0;
  };

  filterForm.addEventListener("input", updateResults);
  filterForm.addEventListener("change", updateResults);
  filterForm.addEventListener("submit", (event) => event.preventDefault());
  filterForm.hidden = false;
  updateResults();
}

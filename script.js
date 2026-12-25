/*
  TaskFlow — Week 1 starter
  Week 1 is a static HTML/CSS layout. JavaScript is intentionally limited
  to small presentation helpers; task creation and board interactions are
  reserved for Week 2 of the internship.
*/

document.addEventListener("DOMContentLoaded", () => {
  const dateElement = document.querySelector("#today-date");

  if (dateElement) {
    const today = new Date();
    dateElement.textContent = new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(today);
  }

  // Keep the sample board counts in sync with the cards in each column.
  const columns = ["todo", "progress", "done"];

  columns.forEach((status) => {
    const list = document.querySelector(`#${status}-list`);
    const count = list ? list.querySelectorAll(".task-card").length : 0;
    const headingCount = document.querySelector(`#${status}-heading-count`);
    const summaryCount = document.querySelector(`#${status}-count`);

    if (headingCount) headingCount.textContent = count;
    if (summaryCount) summaryCount.textContent = count;
  });

  const total = columns.reduce((sum, status) => {
    const list = document.querySelector(`#${status}-list`);
    return sum + (list ? list.querySelectorAll(".task-card").length : 0);
  }, 0);

  const totalElement = document.querySelector("#total-count");
  if (totalElement) totalElement.textContent = total;
});

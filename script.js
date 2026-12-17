"use strict";

// Content and native disclosures work without JavaScript; filtering is optional.
const toolbar = document.querySelector(".project-toolbar");
const buttons = [...document.querySelectorAll("[data-filter]")];
const projects = [...document.querySelectorAll(".project")];
const count = document.querySelector("#project-count");

if (toolbar && count && projects.length) {
  toolbar.hidden = false;
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
      let visible = 0;
      projects.forEach((project) => {
        project.hidden =
          filter !== "all" && project.dataset.category !== filter;
        if (!project.hidden) visible += 1;
      });
      count.textContent = `${visible} ${visible === 1 ? "project" : "projects"}`;
    });
  });
}

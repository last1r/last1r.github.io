const { projects, achievements, stack, workflow } = window.PORTFOLIO;

document.querySelector("#project-list").innerHTML = projects.items.map(project => {
  const shot = project.shot;
  const visual = shot ? `<a class="project-shot" href="${shot.src}" aria-label="Открыть скриншот проекта «${project.name}»"><img src="${shot.src}" width="${shot.w}" height="${shot.h}" loading="lazy" alt="${shot.alt}"></a>` : "";
  return `<article id="${project.id}">
    <div><h3>${project.name}</h3><p class="summary">${project.summary}</p>
    ${project.achievement ? `<p class="result">${project.achievement}.${project.extraAward ? " Награда «" + project.extraAward + "»." : ""}</p>` : ""}
    <p class="tech">${project.tech.join(" · ")}</p>
    ${project.slide ? `<a class="text-link" href="${project.slide.src}">Посмотреть слайд презентации ↗</a>` : ""}
    </div>${visual}</article>`;
}).join("");

document.querySelector("#awards").innerHTML = achievements.items.map(item =>
  `<div class="row"><h3>${item.title}</h3><p>${item.note}</p></div>`).join("");
document.querySelector("#stack-list").innerHTML = stack.groups.map(group =>
  `<div class="row"><h3>${group.name}</h3><p>${group.items.map(item => item.tech).join(", ")}</p></div>`).join("");
document.querySelector("#steps").innerHTML = workflow.steps.map(step =>
  `<div><h3>${step.ru}</h3><p>${step.text}</p></div>`).join("");

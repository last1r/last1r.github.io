const { projects, stack, achievements, workflow } = window.PORTFOLIO;
const number = index => String(index + 1).padStart(2, "0");

function projectVisual(project) {
  if (project.shot) {
    const { src, alt, w, h } = project.shot;
    return `<img src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy">`;
  }
  const { bot, buttons, reply } = project.mock;
  return `<div class="chat" role="img" aria-label="${project.mock.aria}"><strong>➤ &nbsp; ${bot}</strong><p>${reply}</p><div>${buttons.map(label => `<span>${label}</span>`).join("")}</div></div>`;
}

document.querySelector("#project-list").innerHTML = projects.items.map((p, i) => `
  <article class="project" id="${p.id}">
    <div class="visual ${p.visual}"><span class="plate mono">FIG. ${number(i + 1)}</span>${projectVisual(p)}</div>
    <div class="project-body"><div class="eyebrow">${number(i)} / ${p.category}</div>
    <h3>${p.name}</h3><p>${p.summary}</p>
    <details><summary>Подробнее <span aria-hidden="true"></span></summary><div class="detail">
      <p>${p.description}</p>
      <p class="tech">${p.tech.join(" · ")}</p>
      ${p.features ? `<ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}
      ${p.achievement ? `<p>${p.achievement}. ${p.extraAward || p.direction}.</p>` : ""}
      ${p.slide ? `<a class="under" href="${p.slide.src}">Открыть слайд проекта ↗</a>` : ""}
    </div></details></div>
  </article>`).join("");

document.querySelector("#stack-list").innerHTML = stack.groups.map(group => `
  <div><h3>${group.name}</h3><ul>${group.items.map(item => `<li>${item.tech}</li>`).join("")}</ul></div>`).join("");
document.querySelector("#awards").innerHTML = achievements.items.map(item => `
  <div class="award"><span class="mono">${item.year}</span><div><h3>${item.title}</h3><p>${item.note}</p></div></div>`).join("");
document.querySelector("#steps").innerHTML = workflow.steps.map(step => `
  <div><span class="mono">/ ${step.n}</span><h3>${step.ru}</h3><p>${step.text}</p></div>`).join("");

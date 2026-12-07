(() => {
  const content = window.SKUR_CONTENT || { links: {}, updates: [] };

  document.querySelectorAll("[data-link]").forEach((link) => {
    const url = content.links?.[link.dataset.link];
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.removeAttribute("href");
      link.classList.add("is-unavailable");
      link.setAttribute("aria-label", `${link.textContent.trim()} link not added yet`);
      link.addEventListener("click", (event) => event.preventDefault());
    }
  });

  const updatesContainer = document.getElementById("latest-updates");
  if (updatesContainer) {
    const updates = [...(content.updates || [])].sort((a, b) => b.date.localeCompare(a.date));
    if (!updates.length) {
      updatesContainer.innerHTML = '<p class="empty-updates">Updates and announcements will appear here.</p>';
    } else {
      updatesContainer.innerHTML = updates.slice(0, 3).map((item) => {
        const date = new Date(`${item.date}T12:00:00`);
        const formatted = Number.isNaN(date.getTime()) ? item.date : date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
        const image = item.image
          ? `<img class="update-image" src="${item.image}" alt="">`
          : '<div class="update-image update-placeholder" aria-hidden="true">SD</div>';
        return `<article class="update-item">${image}<div><div class="update-date">${formatted}</div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></div></article>`;
      }).join("");
    }
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }
})();

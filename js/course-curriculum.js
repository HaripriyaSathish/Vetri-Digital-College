function toggleAccordion(element) {
  const item = element.parentElement;
  const isActive = item.classList.contains("active");

  document.querySelectorAll(".accordion-item").forEach(i => {
    i.classList.remove("active");
  });

  if (!isActive) {
    item.classList.add("active");
  }
}

function toggleMoreDays() {
  const moreDays = document.getElementById("moreDays");
  const icon = document.getElementById("toggleIcon");

  if (moreDays.style.display === "block") {
    moreDays.style.display = "none";
    icon.innerHTML = "⌄";
  } else {
    moreDays.style.display = "block";
    icon.innerHTML = "⌃";
  }
}
function showReviews() {
    document.getElementById("reviewsSection").classList.remove("hidden");
    document.querySelectorAll(".tab-btn")[0].classList.remove("active");
    document.querySelectorAll(".tab-btn")[1].classList.add("active");
  }

  function showOverview() {
    document.getElementById("reviewsSection").classList.add("hidden");
    document.querySelectorAll(".tab-btn")[1].classList.remove("active");
    document.querySelectorAll(".tab-btn")[0].classList.add("active");
  }
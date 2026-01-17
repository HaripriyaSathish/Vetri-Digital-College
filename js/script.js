const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".course-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    cards.forEach(card => {
      const category = card.getAttribute("data-category");

      if (filter === "all" || filter === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

/* Navigate to next page */
function openCourse() {
  window.location.href = "course.html";
}
function goToSignup() {
    window.location.href = "signup.html";
  }

const slider = document.getElementById("slider");
const dots = document.querySelectorAll(".dot");

let index = 0;

function updateDots() {
  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

function nextSlide() {
  if (index < dots.length - 1) {
    index++;
    slider.style.transform = `translateX(-${index * 280}px)`;
    updateDots();
  }
}

function prevSlide() {
  if (index > 0) {
    index--;
    slider.style.transform = `translateX(-${index * 280}px)`;
    updateDots();
  }
}

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  });

const user = localStorage.getItem("loggedInUser");

  if (user) {
    document.getElementById("user-area").innerHTML =
      `<span style="color:#28b000;font-weight:600">
        Welcome, ${user}
      </span>`;
  }


function openProfile() {
  // Hide sidebar
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");

  // Hide other sections if any
  document.querySelectorAll("section").forEach(sec => {
    sec.style.display = "none";
  });

  // Show profile section
  document.getElementById("profileSection").style.display = "block";
}


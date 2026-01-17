document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const courseKey = params.get("course");

  const course = coursesData[courseKey];
  if (!course) return;

  document.getElementById("courseTitle").innerText = course.title;
  document.getElementById("courseDesc").innerText = course.description;
  document.getElementById("courseInstructor").innerText = course.instructors;
  document.getElementById("oldPrice").innerText = course.oldPrice;
  document.getElementById("newPrice").innerText = course.price;

  document.getElementById("instImg1").src = course.instructorImages[0];
  document.getElementById("instImg2").src = course.instructorImages[1];

  document.getElementById("courseHero").style.background = course.bgColor;

  // 🔥 FEATURES TITLE CHANGE
  document.getElementById("featuresTitle").innerText =
    `${course.title} Course Features`;
});

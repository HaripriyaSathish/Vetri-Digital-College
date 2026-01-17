function openCourse(course) {
  window.location.href = "course.html?course=" + course;
}

const params = new URLSearchParams(window.location.search);
const courseKey = params.get("course");

if (courses[courseKey]) {
  document.getElementById("courseTitle").innerText = courses[courseKey].title;
}

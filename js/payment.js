const courses = {
  "python-fullstack": { name: "Python Full Stack Course", price: 450 },
  "java-fullstack": { name: "Java Full Stack Course", price: 500 },
  "uiux-design": { name: "UI/UX Design Course", price: 450 },
  "data-analytics": { name: "Data Analytics Course", price: 600 },
  "business-analytics": { name: "Business Analytics Course", price: 650 },
  "aws": { name: "AWS Course", price: 700 },
  "mern-stack": { name: "MERN Stack Developer Course", price: 550 },
  "python-backend": { name: "Python Backend Course", price: 400 },
  "java-backend": { name: "Java Backend Course", price: 420 },
  "node-backend": { name: "Node.js Backend Course", price: 430 },
  "data-science": { name: "Data Science Course", price: 750 },
  "mobile-app": { name: "Mobile App Development Course", price: 500 },
  "software-testing": { name: "Software Testing Course", price: 350 },
  "frontend": { name: "Front End Developer Course", price: 380 },
  "digital-marketing": { name: "Digital Marketing Course", price: 300 }
};

const params = new URLSearchParams(window.location.search);
const courseKey = params.get("course");

if (courses[courseKey]) {
  document.getElementById("courseName").innerText = courses[courseKey].name;
  document.getElementById("coursePrice").innerText = `₹${courses[courseKey].price}`;
  document.getElementById("subTotal").innerText = `₹${courses[courseKey].price}`;
  document.getElementById("totalPrice").innerText = `₹${courses[courseKey].price}.00`;
}

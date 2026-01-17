console.log("courses.js loaded");

const coursesData = {
  "python-fullstack": {
    title: "Python Full Stack",
    description: "Become a full-stack developer using Python, Django, HTML, CSS, and JavaScript.",
    instructors: "John, Sarah",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1500",
    price: "₹450",
    bgColor: "#57ecd1"
  },

  "java-fullstack": {
    title: "Java Full Stack",
    description: "Master Java, Spring Boot, frontend technologies, and database management.",
    instructors: "Alex, Maria",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1300",
    price: "₹480",
    bgColor: "#58e9e2"
  },

  "uiux-design": {
    title: "UI/UX Designer",
    description: "Turn your creativity into a UI/UX career. Learn Figma, UX research, and design systems.",
    instructors: "Michael, Esha",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1400",
    price: "₹450",
    bgColor: "#8be3d1"
  },

  "data-analytics": {
    title: "Data Analytics",
    description: "Analyze data using Excel, SQL, Python, and Power BI.",
    instructors: "David",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹2000",
    price: "₹600",
    bgColor: "#48e1ec"
  },

  "business-analytics": {
    title: "Business Analytics",
    description: "Make data-driven business decisions with analytics tools.",
    instructors: "Sophia",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1000",
    price: "₹560",
    bgColor: "#57d0f1"
  },

  "aws": {
    title: "AWS Cloud Computing",
    description: "Learn AWS services, cloud deployment, and DevOps basics.",
    instructors: "Chris",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1100",
    price: "₹430",
    bgColor: "#51e8f0"
  },

  "mern-stack": {
    title: "MERN Stack Developer",
    description: "Build full-stack apps using MongoDB, Express, React, and Node.js.",
    instructors: "Ryan",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1400",
    price: "₹500",
    bgColor: "#70f5f1"
  },

  "python-backend": {
    title: "Python Backend Developer",
    description: "Develop powerful backend applications using Django & APIs.",
    instructors: "Anita",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹2500",
    price: "₹750",
    bgColor: "#7ef1f1"
  },

  "java-backend": {
    title: "Java Backend Developer",
    description: "Backend systems using Java, Spring, and REST APIs.",
    instructors: "Daniel",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1230",
    price: "₹650",
    bgColor: "#7de5ed"
  },

  "node-backend": {
    title: "Node.js Backend Developer",
    description: "Build scalable backend APIs using Node.js and Express.",
    instructors: "Kevin",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹3000",
    price: "₹1600",
    bgColor: "#89eff3"
  },

  "data-science": {
    title: "Data Science",
    description: "Machine learning, Python, statistics, and AI fundamentals.",
    instructors: "Emma",
    instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1500",
    price: "₹550",
    bgColor: "#7ae6e8"
  },

  "mobile-app": {
    title: "Mobile App Development",
    description: "Create Android & iOS apps using modern frameworks.",
    instructors: "Oliver",
    instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹1250",
    price: "₹470",
    bgColor: "#80f5ed"
  },

  "software-testing": {
    title: "Software Testing",
    description: "Manual & automation testing with real-world projects.",
    instructors: "Nina",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹700",
    price: "₹450",
    bgColor: "#80dae7"
  },

  "frontend-dev": {
    title: "Front End Developer",
    description: "HTML, CSS, JavaScript, React, and UI development.",
    instructors: "Lucas",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹2500",
    price: "₹700",
    bgColor: "#7afbdf"
  },

  "digital-marketing": {
    title: "Digital Marketing",
    description: "SEO, social media marketing, ads, and branding strategies.",
    instructors: "Ava",
     instructorImages: ["images/8e1ba011766e5cd5417a0ee265f714f7971fd1ec.jpg", "images/cd8ede97d41fc3408152513c2e840a3dafae6411.jpg"],
    oldPrice: "₹2500",
    price: "₹2,800",
    bgColor: "#74f8eb"
  }
};


function buyNow() {
  window.location.href = "payment.html";
}

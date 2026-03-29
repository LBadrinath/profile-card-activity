const updateBtn = document.getElementById("updateBtn");
const hobbyBtn = document.getElementById("hobbyBtn");
const viewBtn = document.getElementById("viewBtn");

const nameInput = document.getElementById("nameInput");
const titleInput = document.getElementById("titleInput");

const profileName = document.getElementById("profileName");
const profileTitle = document.getElementById("profileTitle");
const hobbyDisplay = document.getElementById("hobbyDisplay");
const viewDisplay = document.getElementById("viewDisplay");

const hobbies = ["Reading", "Coding", "Traveling", "Gaming", "Photography"];

updateBtn.addEventListener("click", () => {
  const newName = nameInput.value.trim();
  const newTitle = titleInput.value.trim();

  if (newName !== "") {
    profileName.textContent = newName;
  }

  if (newTitle !== "") {
    profileTitle.textContent = newTitle;
  }

  if (newName === "" && newTitle === "") {
    alert("Please enter a name or title.");
  }
});

hobbyBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * hobbies.length);
  hobbyDisplay.textContent = "Hobby: " + hobbies[randomIndex];
});

const createViewCounter = () => {
  let count = 0;

  return () => {
    count++;
    viewDisplay.textContent = "Profile Views: " + count;
  };
};

const increaseViews = createViewCounter();

viewBtn.addEventListener("click", () => {
  increaseViews();
});
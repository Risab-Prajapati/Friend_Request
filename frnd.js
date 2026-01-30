let istatus = document.querySelector("h2");
let btn = document.querySelector("#add-frnd");

let check = 0;

btn.addEventListener("click", () => {
  if (check == 0) {
    istatus.innerText = "Friend";
    istatus.style.color = "green";
    btn.innerText = "Remove";
    btn.style.backgroundColor = "red";
    btn.style.color = "white";
    check = 1;
  } else {
    istatus.innerText = "Not Friend";
    istatus.style.color = "red";
    btn.innerText = "Add Friend";
    btn.style.backgroundColor = "green";
    check = 0;
  }
});

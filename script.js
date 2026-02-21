let button = document.querySelector(".btn");
let input = document.querySelector(".input");
let list = document.querySelector(".list");
let ubtn = document.querySelector(".ubtn");

let addlist = [];
let uindex;

button.addEventListener("click", function () {
  addlist.push(input.value);
  input.value = "";
  display();
});

function display() {
  list.innerHTML = "";
  for (let i = 0; i < addlist.length; i++) {
    list.innerHTML += `<li> ${addlist[i]}  <button class='edit'>Edite </button> <button class='dlt'> Delete </button> </li>`;
  }
  let dlt = document.querySelectorAll(".dlt");
  let dltArry = Array.from(dlt);

  let edit = document.querySelectorAll(".edit");
  let editArry = Array.from(edit);

  dltArry.map((bt, index) => {
    bt.addEventListener("click", function () {
      addlist.splice(index, 1);
      display();
    });
  });

  editArry.map((bt, index) => {
    bt.addEventListener("click", function () {
      input.value = addlist[index];
      uindex = index;
      ubtn.style.display = "inline-block";
      button.style.display = "none";
    });
  });
}

ubtn.addEventListener("click", function () {
  addlist[uindex] = input.value;
  ubtn.style.display = "none";
  button.style.display = "inline-block";
  input.value = "";
  display();
});

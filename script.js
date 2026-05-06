var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");

var addpopupbutton = document.getElementById("add-popup-button");

addpopupbutton.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox.style.display = "block";
});

var cancelpopup = document.getElementById("cancel-popup");

cancelpopup.addEventListener("click", function (event) {
  event.preventDefault();
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

var addbook = document.getElementById("add-book");
var container = document.querySelector(".container");
var booktitleinput = document.getElementById("book-title-input");
var bookauthorinput = document.getElementById("book-author-input");
var bookdescription = document.getElementById("book-description-input");

addbook.addEventListener("click", function (event) {
  event.preventDefault();
  var div = document.createElement("div");
  div.setAttribute("class", "book-container");
  div.innerHTML = `<h2>${booktitleinput.value}</h2>
                    <h5>${bookauthorinput.value}</h5>
                    <p>${bookdescription.value}</p>
                    <button onclick="deletebtn(event)">DELETE</BUTTON>
                    `;

  container.append(div);
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

function deletebtn(event) {
  event.target.parentElement.remove();
}

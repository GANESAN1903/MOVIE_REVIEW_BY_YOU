var popupoverlay = document.querySelector(".popupoverlay");
var popupbox = document.querySelector(".popupbox"); // ✅ use querySelector for class
var popupbutton = document.getElementById("popupbutton"); // ✅ matches your old HTML
var cancelbutton = document.getElementById("cancel-book");
var addbutton = document.getElementById("add-book");
var container = document.querySelector(".container");
var booktitle = document.getElementById("book-title-input");
var bookauthor = document.getElementById("book-author-input");
var description = document.getElementById("book-desc");

// Show popup
popupbutton.addEventListener("click", function () {
  popupoverlay.style.display = "block";
  popupbox.style.display = "block";
});

// Hide popup when cancel button clicked
cancelbutton.addEventListener("click", function (event) {
  event.preventDefault();
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

// Add new review
addbutton.addEventListener("click", function (event) {
  event.preventDefault();
  var div = document.createElement("div");
  div.setAttribute("class", "book-contents"); // ✅ correct class for styling
  div.innerHTML = `<h2>${booktitle.value}</h2>
      <br>
      <h3>${bookauthor.value}</h3>
      <br>
      <h4>${description.value}</h4>
      <br>
      <button onclick="deleteButton(event)">DELETE</button>
  `;
  container.append(div);
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";

  booktitle.value="";
  bookauthor.value="";
  description.value="";
});
 
  function deleteButton(event)
  {
    event.target.parentElement.remove()
  };
  
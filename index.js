var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addpopupbutton=document.getElementById("add-popup-button")

addpopupbutton.addEventListener("click",function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"

})

var cancelpopup=document.getElementById("cancel-popup")
cancelpopup.addEventListener("click",function(event){
  event.preventDefault()
  popupoverlay.style.display="none"
    popupbox.style.display="none"

})
var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitleinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookdescriptioninput=document.getElementById("book-description-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()

    if (booktitleinput.value.trim() === "" || bookauthorinput.value.trim() === "" || bookdescriptioninput.value.trim() === "") {
        alert("Please fill in all fields before adding the note.");
        return;
    }

    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitleinput.value}</h2>
    <h3>${bookauthorinput.value}</h3>
    <p>${bookdescriptioninput.value}</p>
    <button onclick="deletebook(event)">Delete</button>`;
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
    booktitleinput.value="";
    bookauthorinput.value="";
    bookdescriptioninput.value="";

})
function deletebook(event)
{
    event.target.parentElement.remove()
}

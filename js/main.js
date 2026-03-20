
let ulList = document.querySelector(".show-list");
// to show list item
function showList() {
    ulList.style.display = "flex";
    // ulList.style.visibility = "visible"
    ulList.style.top = "50px";
    // ulList.style.opacity = "1";
}
let form = document.querySelector(".form");
let inputName = document.getElementById("name")
let inputEmail = document.getElementById("email");

document.forms[0].onsubmit = function(events) {
    let nameValue = false;
    let emailValue = false;

    if (inputName.value !== "") {
        nameValue = true;
    }
    if (inputEmail.value !== "") {
        emailValue = true;
    }
    if (inputName === false && inputEmail === false) {
        events.preventDefault();
    }
};

let get = document.querySelector(".get");
function showForm() {
    get.style.display = "flex";
}

let getTow = document.querySelector(".get-tow");
function showBox() {
    getTow.style.display = "flex";
}

let closeAll = document.querySelector(".fa-close");
// closeAll. = removeAll;
closeAll.addEventListener('click', function() {
    get.style.display = "none";
}) ;
function removeBox() {
    getTow.style.display = "none";
};

// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

// slider div 
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const likes = document.querySelectorAll('.like');

function showSlide(index) {
  slides.forEach((slide, i) => {
    if (i === index) {
      slide.style.display = 'block';
    } else {
      slide.style.display = 'none';
    }
  });
}

function previousSlide() {
  currentSlide--;
  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }
  showSlide(currentSlide);
}

function nextSlide() {
  currentSlide++;
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }
  showSlide(currentSlide);
}

// Show the initial slide
showSlide(currentSlide);

// Increment likes when a slide is clicked
slides.forEach((slide, i) => {
  slide.addEventListener('click', () => {
    const likeElement = likes[i];
    let likeCount = parseInt(likeElement.textContent);
    likeCount++;
    likeElement.textContent = likeCount;
  });
});

let newGet = document.querySelector(".new-get");
function newGetShow() {
  newGet.style.display = "flex";
};
let getOne =  document.querySelector(".get-one");
function getOneShow() {
  getOne.style.display = "flex";
};
let moveGetOne = document.querySelector(".move");
function removeGetOne() {
  getOne.style.display = "none";
}
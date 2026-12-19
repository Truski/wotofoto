var slideIndex = 1;
var modalOpen = false;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
    slideIndex = 1
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}

function closeModal() {
  $('body').css('overflow', 'auto');
  modal.style.display = "none";
  modalOpen = false;
}

function openModal() {
  modal.style.display = "block";
  $('body').css('overflow', 'hidden');
  modalOpen = true;
}

// Get the modal
var modal = document.getElementById("myModal");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close")[0];

$('.row img').click(function(e) {
  var position = parseInt($(e.target).attr('src').split('/')[2].split('-')[0]);
  currentSlide(position);
  openModal();
});

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
  closeModal();
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    closeModal();
  }
}

$(document).keyup(function(e) {
  if (e.keyCode === 27) {
    closeModal();
  }
})

$(document).keydown(function(e) {
  console.log("keydown");
  if (e.keyCode === 37 && modalOpen) {
    plusSlides(-1);
  } else if (e.keyCode === 39 && modalOpen) {
    plusSlides(1);
  }
});

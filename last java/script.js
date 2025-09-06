function changeImage() {
  let img = document.getElementById("myImage");


  if (img.src.includes("image1.jpg")) {
    img.src = "image2.jpg"; 
  } else {
    img.src = "image1.jpg"; 
  }
}

var sidenav = document.querySelector(".side-navbar");



function showSideNav()
{

   sidenav.style.left= "0";
}

function closeSideNav()
{

   sidenav.style.left= "-50%";
}




var imgContainer = document.getElementById("img-container");
var search = document.getElementById("search-element");
var imagediv = imgContainer.querySelectorAll(".search-img");

search.addEventListener("keyup", function(event){
   for(i=0; i<imagediv.length; i++){
      var entredtext = event.target.value.toUpperCase();

      var imagevalue = imagediv[i].querySelector("p").textContent.toUpperCase(); 
      if(imagevalue.indexOf(entredtext)<0){
         imagediv[i].style.display="none";
      }
     else{
         imagediv[i].style.display="block";
     }
   }
})
 
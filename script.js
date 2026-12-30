function correct1(){
   reset();
document.getElementById("ans1").textContent="Correct";
}
function correct2(){
   reset();
document.getElementById("ans2").textContent="Failed";

}
function correct3(){
  reset();
document.getElementById("ans3").textContent="Failed";

}
 function reset(){
document.getElementById("ans1").textContent="";
document.getElementById("ans2").textContent="";
document.getElementById("ans3").textContent="";

 }
 function result(){
  document.getElementById("result").textContent="HTML";
 }

  function next4(){
   start();
document.getElementById("next5").textContent="Failed";
}
function next5(){
   start();
document.getElementById("next6").textContent="Correct";

}
function next6(){
  start();
document.getElementById("next7").textContent="Failed";

}
 function results(){
  document.getElementById("results").textContent="CSS";
 }
 function start(){
    document.getElementById("next5").textContent="";
document.getElementById("next6").textContent="";
document.getElementById("next7").textContent="";
 }
       


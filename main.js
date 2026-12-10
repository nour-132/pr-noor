var name ="nnnnnnn";
 const greet=(name)=>{
    console.log("hello"+name);
}
 greet("nour")
const btntop=document.getElementById("boton");
window.onscroll=function(){
     if(document.documentElement.scrollTop>300){
         btntop.style.display="block";
    }else{
         btntop.style.display="none";
     }
 };
 btntop.addEventListener("click",function(){

     window.scroll({
        top:0,
        left:0,
     })

 });
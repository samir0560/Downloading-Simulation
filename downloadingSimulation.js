let count=0;

let progress=document.querySelector(".progress-bar");
let percentage=document.querySelector(".percentage");
let btn=document.querySelector("button");
let message=document.querySelector(".message");
let h2=document.querySelector("h2");

btn.addEventListener("click",function(){
    
let download=setInterval(function(){
    if(count<=99){
        count++;
        progress.style.width=count + "%";
        percentage.textContent=count + "%";
    }
    else{
        clearInterval(download);
        document.querySelector("h2").textContent="File Downloaded!";
        h2.style.color="green";
        message.textContent="Your file has been downloaded successfully!";
        message.style.color="red";
    }
},30);
});
let total;
let time;
function clock(){
let hours=now.getHours().toString().padStart(2,0)
let min=now.getMinutes().toString().padStart(2,0)
let sec=now.getSeconds().toString().padStart(2,0)
time=`${hours}:${min}:${sec}`
total=document.getElementById("display-box").textContent=time
}
function start(){
    setInterval(clock,1000)
}
function stop(){
    
    setInterval(clock)
}
function reset(){
    
    total=document.getElementById("display-box").textContent="00:00:00"
}



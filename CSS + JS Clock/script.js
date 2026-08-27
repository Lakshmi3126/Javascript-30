const hourhand = document.querySelector('.hour-hand');
const minhand = document.querySelector('.min-hand');
const secondhand = document.querySelector('.second-hand');
function setClock(){
    const now = new Date();
    const hr = now.getHours();
    const min = now.getMinutes();
    const sec = now.getSeconds();
    const secDeg = sec*6-90;
    const minDeg = min*6-90;
    const hrDeg = hr * 30 + min * 0.5 - 90;
    if(sec===0){
        secondhand.style.transition = 'none';
    }else{
        secondhand.style.transition = 'transform 0.1s';
    }
    
    secondhand.style.transform = `rotate(${secDeg}deg)`;
    minhand.style.transform = `rotate(${minDeg}deg)`;
    hourhand.style.transform = `rotate(${hrDeg}deg)`;
}
setInterval(setClock, 1000);
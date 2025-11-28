const canvas=document.getElementById("game");
const ctx=canvas.getContext("2d");
function resize(){
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;
}
resize();
window.onresize=resize;

let lane=1; //0-1-2
let swipeStartX=null;

canvas.addEventListener("touchstart",e=>{
  swipeStartX=e.touches[0].clientX;
});
canvas.addEventListener("touchend",e=>{
  const end=e.changedTouches[0].clientX;
  if(swipeStartX!==null){
    const dx=end-swipeStartX;
    if(Math.abs(dx)>50){
      if(dx<0 && lane>0) lane--;
      else if(dx>0 && lane<2) lane++;
    }
  }
  swipeStartX=null;
});

// forward movement
let z=0;
let speed=0.1;

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // simple 3D ground grid animating forward
  z+=speed;

  const w=canvas.width, h=canvas.height;
  ctx.strokeStyle="white";
  ctx.lineWidth=2;

  // draw lanes perspective
  for(let i=0;i<20;i++){
    const zz = i*20 - (z%20);
    const scale = 1/(1+zz*0.01);
    const y = h*0.2 + (h*0.6)*(1-scale);
    const laneWidth = w*0.6*scale;

    ctx.beginPath();
    ctx.moveTo(w/2 - laneWidth, y);
    ctx.lineTo(w/2 + laneWidth, y);
    ctx.stroke();
  }

  // draw player rectangle in front
  let xPos= [w*0.35, w*0.5, w*0.65][lane];
  ctx.fillStyle="yellow";
  ctx.fillRect(xPos-30, h*0.75, 60, 80);

  requestAnimationFrame(draw);
}
draw();

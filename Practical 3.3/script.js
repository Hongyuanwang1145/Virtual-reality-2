let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene"); 

 window.onclick = ()=>{
    dart = new Dart();
  } 
  for(let i = 0; i < 20; i++){
    let x = rnd(-10,10);
    let z = rnd(-10,10);
    blocks.push(new Block(x,z));
  }
  setTimeout(loop,100);


  loop();
})

function loop(){

  
  window.requestAnimationFrame( loop );
}

var c1 = console.log ;

const btnEvent = document.getElementById('btnEvent');
// const mouseM = document.getElementById('box');
const mouseM = document.getElementById('mouseM');
const mouseChange = document.getElementById('mouseChange');

let onmouseHanlder = (event) => {
	event.target.style.backgroundColor = 'yellow' ;
}

let onOutHanlder = (event) => {
	event.target.style.backgroundColor = 'red' ;
}

// box.style.width = '30 0px' ;
// box.style.height = '300px';
// box.style.backgroundColor= 'red' ;










mouseM.addEventListener('mouseenter', onmouseHanlder)
mouseM.addEventListener('mouseout' , onOutHanlder)
let game = [];
let userseq = [];
let start = false;
let highscore = 0;
let btarr = ["red", "blue", "yellow", "green"];
let lev = 0;
let btns = document.querySelectorAll(".btn");
let level = document.querySelector("h2");
document.addEventListener("keypress", function () {
  if (start === false) {
    start === true;
    levup();
  }
});
function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 150);
}
function levup() {
  lev++;
  userseq = [];
  let randidx = Math.floor(Math.random() * 4);
  let randcolor = btarr[randidx];
  level.innerText = `level ${lev}`;
  // console.log(randidx);
  game.push(randcolor);
  console.log(game);
  let randbtn = document.querySelector(`.${randcolor}`);
  btnFlash(randbtn);
}
function check(idx) {
  if (userseq[idx] === game[idx]) {
    if (userseq.length == game.length) {
      setTimeout(levup, 1000);
    }
  } else {
    level.innerHTML = `game over Your score was <b>${lev}</b> <br> press any key to start`;
    highscore = lev;
    let score = document.querySelector("p");
    score.innerText = `High score is ${highscore}`;
    reset();
  }
}
function btnpress() {
  let btn = this;
  btnFlash(btn);
  userColor = btn.getAttribute("id");
  userseq.push(userColor);
  check(userseq.length - 1);
}
for (btn of btns) {
  btn.addEventListener("click", btnpress);
}
function reset() {
  start = false;
  game = [];
  userseq = [];
  lev = 0;
}

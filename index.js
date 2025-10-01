const display = document.getElementById("display");
const konto = document.getElementById("konto")
x ="Richtig";
y ="Falsch";
let zahl = "";
let conto ="";
conto = konto;
  for (let i = 0; i < 4; i++) {
  let zufall = Math.floor(Math.random() * 4) + 1;
  zahl += zufall;}
  console.log(zahl);
   conto.value = Number(conto.value) + 100;
  




function appendDisplay(input){


if(Number(conto.value) < 1){
  display.value ="You Lost";
  display.value += "";
}else

  if(Number(conto.value) > 499){
  display.value ="You WON";
  display.value += "";
}else

if(display.value == y){
    display.value += "";

}else if(display.value == x){
    display.value += "";

}else{
    display.value += input;

}
}
function appendRstDisplay(input){
display.value = "";
}
function appendGoDisplay(input){
if(display.value == zahl){
    display.value = x;
    conto.value = Number(conto.value) + 50;
    conto = konto;
    zahl ="";
    for (let i = 0; i < 4; i++) {
  let zufall = Math.floor(Math.random() * 4) + 1;
  zahl += zufall;}

console.log(zahl);
    
}else{
    display.value = y;
    conto.value -=10;
    conto = konto;
    zahl ="";
    for (let i = 0; i < 4; i++) {
  let zufall = Math.floor(Math.random() * 4) + 1;
  zahl += zufall;}

console.log(zahl);

}
}

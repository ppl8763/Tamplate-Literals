
function show(){
const name1=document.getElementById('name').value;
const age=document.getElementById('age').value;
const dt=`my name is ${name1} and my age is ${age}`
document.getElementById('result').innerHTML=dt;
console.log(dt)
}
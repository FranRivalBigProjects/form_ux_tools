function calc(){
let fields=parseFloat(document.getElementById('a').value)||0;
let errors=parseFloat(document.getElementById('b').value)||0;
let time=parseFloat(document.getElementById('c').value)||0;

let friction = (fields * 0.5) + (errors * 2) + (time / 10);

let level = friction < 20 ? "Low friction ✅" :
            friction < 50 ? "Moderate friction ⚖️" :
            "High friction ⚠️";

let recommendation = "";
if(fields > 10) recommendation += "Too many fields. Reduce form length.<br>";
if(errors > 2) recommendation += "High error rate. Improve validation.<br>";
if(time > 60) recommendation += "Form takes too long. Simplify UX.<br>";

document.getElementById('result').innerHTML =
"Friction Score: " + friction.toFixed(2) + "<br><br>" + level + "<br><br>" + recommendation;
}

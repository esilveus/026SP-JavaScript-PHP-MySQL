/*    JavaScript 7th Edition
      Chapter 2
      Project 02-01

      Celsius <-> Farenheit Coverter
      Author: Erika Silveus
      Date: 02/16/2026

      Filename: project02-01.js
 */

function FahrenheitToCelsius(degree) {
      return (degree -32) / 1.8;
}

function CelsiusToFarenheit(degree) {
      return (degree * 1.8) + 32;
}

document.getElementById("cValue").onchange = function() {
    var cDegree = document.getElementById("cValue").value;
    document.getElementById("fValue").value = CelsiusToFarenheit(cDegree);
};

document.getElementById("fValue").onchange = function() {
    var fDegree = document.getElementById("fValue").value;
    document.getElementById("cValue").value = FahrenheitToCelsius(fDegree);
};

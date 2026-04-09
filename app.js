const k = document.getElementById("k");
const f = document.getElementById("f");

document.getElementById("btn-convertir").addEventListener("click", () => {
    const celsius = Number(document.getElementById("valor").value);
    if(isNaN(celsius)) {
        confirm("No es un numero, vuelva a ingresar un valor!");
    } else {
        conversionTemperatura(celsius);
    }
});

function conversionTemperatura(celsius) {
    const fahrenheit = (9/5 * celsius) + 32;
    const kelvin = celsius + 273.15;
    k.innerHTML = kelvin;
    f.innerHTML = fahrenheit;
}
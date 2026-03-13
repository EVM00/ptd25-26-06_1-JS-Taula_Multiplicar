function proceder() {
    let num0 = parseInt(document.getElementById("num0").value);

    document.getElementById("output0").innerHTML = "";

    for (let i = 0; i <= 10; i++) {
        let res = num0 * i;
        document.getElementById("output0").innerHTML += num0 + " x " + i + " = " + res + "<br>";
    } if (isNaN(num0)) {
        document.getElementById("output0").innerHTML = "Lletres‽ A matematiques‽ Em recorda a les masacres al laboratori en aquells examens de FQ i mat...";
    }
}
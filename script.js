function run() {
    let HTMLCode = document.getElementById("HTML-Code");
    let CSSCode = document.getElementById("CSS-Code");
    let JSCode = document.getElementById("JS-Code");
    let Output = document.getElementById("Output");
    Output.contentDocument.body.innerHTML = HTMLCode.value + "<style>" + CSSCode.value + "</style>";
    Output.contentWindow.eval(JSCode.value);
}
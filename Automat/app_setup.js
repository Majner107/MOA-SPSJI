const radioButtons = document.querySelectorAll("input[name = 'color']");

radioButtons.forEach(radio => {
    radio.addEventListener("change",vybanyRadioButton);
});


function vybanyRadioButton(event) {
    console.log(event.target.value);
}

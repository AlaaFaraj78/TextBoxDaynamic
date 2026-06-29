
function addTextBox(button) {
    const row = button.parentElement;

    const newRow = document.createElement("div");
    newRow.className = "textbox-div";

    newRow.innerHTML = `
        <input class="textboxinput" type="text" >
        <button class="btnClick addBtn" onclick="addTextBox(this)">+</button>
        <button class="btnClick removeBtn" onclick="removeTextBox(this)">-</button>
      `;

    row.after(newRow);
    textBoxCount();
}

function removeTextBox(button) {
    const row = button.parentElement;
    row.remove();
    textBoxCount();
}

function textBoxCount() {
    document.getElementById("textcount").textContent = document.querySelectorAll(".textbox-div").length;
}


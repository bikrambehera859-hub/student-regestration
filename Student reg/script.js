let editIndex = null;

// Add or Update student record
function addData() {
    let name = document.getElementById("name").value;
    let studentClass = document.getElementById("class").value;
    let address = document.getElementById("address").value;
    let contact = document.getElementById("contact").value;

    if (!name || !studentClass || !address || !contact) {
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("studentTable").getElementsByTagName("tbody")[0];

    
    if (editIndex !== null) {
        let row = table.rows[editIndex];
        row.cells[0].innerHTML = name;
        row.cells[1].innerHTML = studentClass;
        row.cells[2].innerHTML = address;
        row.cells[3].innerHTML = contact;

        editIndex = null;
        clearForm();
        return;
    }

    let newRow = table.insertRow();

    newRow.insertCell(0).innerHTML = name;
    newRow.insertCell(1).innerHTML = studentClass;
    newRow.insertCell(2).innerHTML = address;
    newRow.insertCell(3).innerHTML = contact;

    let actions = newRow.insertCell(4);
    actions.innerHTML = `
        <button class="edit" onclick="editRow(this)">Edit</button>
        <button class="delete" onclick="deleteRow(this)">Delete</button>
    `;

    clearForm();
}

function editRow(button) {
    let row = button.parentNode.parentNode;
    editIndex = row.rowIndex - 1;

    document.getElementById("name").value = row.cells[0].innerHTML;
    document.getElementById("class").value = row.cells[1].innerHTML;
    document.getElementById("address").value = row.cells[2].innerHTML;
    document.getElementById("contact").value = row.cells[3].innerHTML;
}

function deleteRow(button) {
    let row = button.parentNode.parentNode;
    document.getElementById("studentTable").deleteRow(row.rowIndex);
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("class").value = "";
    document.getElementById("address").value = "";
    document.getElementById("contact").value = "";
}

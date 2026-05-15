function addStudent(){

    // Get input values
    let name = document.getElementById("name").value;

    let dept = document.getElementById("dept").value;

    // Get table body
    let table = document.getElementById("studentList");

    // Create new row
    let row = table.insertRow();

    // Create cells
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);

    // Add values
    cell1.innerHTML = name;
    cell2.innerHTML = dept;

    // Clear input fields
    document.getElementById("name").value = "";

    document.getElementById("dept").value = "";
}
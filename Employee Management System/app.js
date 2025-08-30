// Employee Array
let employees = [];

// Function to Add Employee
function addEmployee() {
  const id = document.getElementById("empId").value;
  const name = document.getElementById("empName").value;
  const position = document.getElementById("empPosition").value;
  const salary = parseFloat(document.getElementById("empSalary").value);
  const department = document.getElementById("empDepartment").value;
  const availability = document.getElementById("empAvailability").value === "true";

  if (!id || !name || !position || isNaN(salary) || !department) {
    alert("Please fill all fields!");
    return;
  }

  employees.push({ id, name, position, salary, department, availability });
  displayEmployees();
  clearForm();
}

// Function to Display Employees
function displayEmployees(list = employees) {
  const tableBody = document.querySelector("#employeeTable tbody");
  tableBody.innerHTML = "";

  list.forEach(emp => {
    const row = `
      <tr>
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.position}</td>
        <td>${emp.salary}</td>
        <td>${emp.department}</td>
        <td>${emp.availability ? "Available" : "Not Available"}</td>
        <td>
          <button onclick="removeEmployee('${emp.id}')">Remove</button>
          <button onclick="toggleAvailability('${emp.id}')">Toggle Availability</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// Function to Remove Employee
function removeEmployee(id) {
  employees = employees.filter(emp => emp.id !== id);
  displayEmployees();
}

// Function to Update Employee
function updateEmployee() {
  const id = document.getElementById("empId").value;
  let employee = employees.find(emp => emp.id === id);

  if (employee) {
    employee.name = document.getElementById("empName").value || employee.name;
    employee.position = document.getElementById("empPosition").value || employee.position;
    employee.salary = parseFloat(document.getElementById("empSalary").value) || employee.salary;
    employee.department = document.getElementById("empDepartment").value || employee.department;
    employee.availability = document.getElementById("empAvailability").value === "true";
    displayEmployees();
    clearForm();
  } else {
    alert("Employee not found!");
  }
}

// Function to Search Employee
function searchEmployee() {
  const term = document.getElementById("searchInput").value.toLowerCase();
  const filtered = employees.filter(emp => emp.name.toLowerCase().includes(term));
  displayEmployees(filtered);
}

// Function to Calculate Total Salary of Available Employees
function calculateTotalSalary() {
  const total = employees
    .filter(emp => emp.availability)
    .reduce((sum, emp) => sum + emp.salary, 0);

  document.getElementById("totalSalary").innerText = "Total Salary: $" + total;
}

// Function to Generate Department Report
function generateDepartmentReport() {
  const report = {};
  employees.forEach(emp => {
    if (!report[emp.department]) report[emp.department] = 0;
    report[emp.department] += emp.salary;
  });

  const reportList = document.getElementById("departmentReport");
  reportList.innerHTML = "";
  for (let dept in report) {
    reportList.innerHTML += `<li>${dept}: $${report[dept]}</li>`;
  }
}

// Function to Sort Employees by Salary
function sortBySalary(ascending = true) {
  employees.sort((a, b) => ascending ? a.salary - b.salary : b.salary - a.salary);
  displayEmployees();
}

// Function to Toggle Availability
function toggleAvailability(id) {
  let employee = employees.find(emp => emp.id === id);
  if (employee) {
    employee.availability = !employee.availability;
    displayEmployees();
  }
}

// Clear Form
function clearForm() {
  document.getElementById("empId").value = "";
  document.getElementById("empName").value = "";
  document.getElementById("empPosition").value = "";
  document.getElementById("empSalary").value = "";
  document.getElementById("empDepartment").value = "";
  document.getElementById("empAvailability").value = "true";
}

interface Student{
	firstName: string;
	lastName: string;
	age: number;
	location: string;
}

const Student1: Student = {
	firstName: "Julien",
	lastName: "Gog",
	age: 26,
	location: "Lyon"
}

const Student2: Student = {
	firstName: "Gorge",
	lastName: "Noni",
	age: 56,
	location: "Valence"
}

const studentsList: Student[] = [Student1, Student2];

const table = document.createElement("table");
const tbody = document.createElement("tbody");

studentsList.forEach((Student) => {
	const line = document.createElement("tr");

	const cell1 = document.createElement("td");
	cell1.textContent = Student.firstName;

	const cell2 = document.createElement("td");
	cell2.textContent = Student.location;

	line.appendChild(cell1);
	line.appendChild(cell2);
	tbody.appendChild(line);
})
table.appendChild(tbody);
document.body.appendChild(table);

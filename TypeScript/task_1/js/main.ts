interface Teacher{
	readonly firstName: string;
	readonly lastName: string;
	fullTimeEmployee: boolean;
	yearsOfExperience?: number;
	location: string;
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	[propName: string]: any;
}

const teacher3: Teacher = {
  firstName: 'John',
  fullTimeEmployee: false,
  lastName: 'Doe',
  location: 'London',
  contract: false,
};

console.log(teacher3);

interface Directors extends Teacher {
	numberOfReports : number;
}

const director1: Directors = {
  firstName: 'Joni',
  lastName: 'low',
  location: 'lyon',
  fullTimeEmployee: true,
  numberOfReports: 17,
};
console.log(director1);

interface printTeacherFunction{
	(firstName: string, lastname: string): string;
}

const printTeacher: printTeacherFunction = (firstName, lastName) => {
	return firstName[0]+ "." + lastName;
};

console.log(printTeacher("John", "Doe"));

interface StudentClassInterface {
	workOnHomework(): string;
	displayName(): string;
}

class StudentClass implements StudentClassInterface {

	firstName: string;
	lastName: string;

	constructor(firstName: string, lastName: string){
		this.firstName = firstName;
		this.lastName = lastName;
	}

	workOnHomework(): string {
		return "Currently working";
	}

	displayName(): string {
		return this.firstName;
	}
}

const student = new StudentClass("John", "Doe");
console.log(student.workOnHomework());
console.log(student.displayName());

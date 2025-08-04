class Employee {
	constructor (name, position, salary) {
		this.name = name;
		this.position = position;
		this.salary = salary;
	}
}

class Manager extends Employee {
	constructor (name, position, salary, department) {
		super(name, position, salary);
		this.department = department;
	}
	
	lead() {
		console.log(`${this.name} memimpin departemen ${this.department}`);
	}
}

const manager1 = new Manager("asdf", "-2000,3400", "Rp1", "mewer");
manager1.lead();
//class Animal {
//	constructor (name) {
//		this.name = name;
//	}
	
//	eat() {
//		console.log(`${this.name} sedang makan (nomnomnomnomnomnom)`);
//	}
//}

//class Cat extends Animal {
//	constructor (name, color) {
//		super(name);
//		this.color = color;
//	}

//	meow() {
//		console.log(`meow :3 ${this.color.toUpperCase()}`);
//	}
//}

//const cat = new Cat("danish", "hitam");

//cat.eat();
//cat.meow();

class Animal {
	constructor(name) {
		this.name = name;
	}
	
	speak() {
		console.log(`${this.name} laksjdklajsdklasjaslkdjaskldjsdjk`);
	}
}

class Dog extends Animal {
	bark() {
		console.log(`${this.name} AWOOOOOOOOOOOOOOOOOooo`);
	}
}

class Bird extends Animal {
	fly() {
		console.log(`${this.name} terbang`);
	}
}

const dog1 = new Dog("dok");
dog1.bark();
dog1.speak();

const bird1 = new Bird("birb");
bird1.speak();
bird1.fly();

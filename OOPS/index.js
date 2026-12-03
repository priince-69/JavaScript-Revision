class Employee {
  #salary;

  constructor(name, salary) {
    this.name = name;
    this.#salary = salary;
  }

  getSalary() {
    return this.#salary;
  }

  work() {
    console.log(this.name + " is working");
  }
}

class Developer extends Employee {
  constructor(name, salary, language) {
    super(name, salary);
    this.language = language;
  }

  work() {
    console.log(
      this.name + " is coding in " + this.language
    );
  }
}

const emp1 = new Employee("Rahul", 30000);
const dev1 = new Developer("Amit", 50000, "JavaScript");

console.log(emp1.getSalary());

emp1.work();
dev1.work();
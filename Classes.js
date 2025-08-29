class Person {
    

    constructor(name,age)
    {
        this.name = name;
        this.age= age;

    }

    greet()
    {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
    
}
const Sharath = new Person("Sharath",21);
    Sharath.greet();
    
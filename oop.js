class User {
  constructor(name, email, age) {
    this.name = name;
    this.email = email;
    this.age = age;
  }

  login = () => {
    return `User logged in successfully, ${this.name}`;
  };
}

const date = new Date();
console.log(date);

class Teacher extends User {
  constructor(name, email, age, course) {
    super(name, email, age);
    this.course = course;
  }

  makeAssignment() {
    return `HEre is your assignmet`;
  }
}

const user1 = User("Kishan", "kishan@mahakal.com", 27);
const user2 = new User("Garuva", "garuva@mahakal.com", 29);
const admin1 = new Teacher("Sangam", "sng@mail.com", 30, "devops");
console.log(admin1);
console.log(user1.login());
console.log(user2.login());

// step1 -{} --> this
//{
// name: 'Kishan'
// email: kishan@mahakal.com
// }

function bises() {
  console.log("bises", this);
}

const aatish = () => {
  console.log("aatish", this);
};

console.log("global", this);

bises();
aatish();

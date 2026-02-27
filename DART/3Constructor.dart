class Student {
  String name;
  int age;

  // Default constructor
  Student(this.name, this.age);

  // Named constructor: onlyName
  Student.onlyName(this.name) : age = 0;

  // Named constructor: guest
  Student.guest() : name = "Guest", age = 0;

  void display() {
    print("Name: $name, Age: $age");
  }
}

void main() {
  Student student1 = Student("Abhi", 30);
  student1.display();

  Student student2 = Student.onlyName("Sharma");
  student2.display();

  Student student3 = Student.guest();
  student3.display();
}


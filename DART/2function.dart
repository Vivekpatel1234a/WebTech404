/*void greet(){
    print("Hello, welcome to Dart programming!");
}
void main(){
    greet();
}
*/


//function with return type 
/*
double add(int a, int b){
    return a/b;
}
void main(){
    double result=add(5,10);
    print(result);
}
*/


/*arrow function
int square(int n)=>n*n;
void main(){
    int result=square(7);
    print(result);
}
*/

//positional optional parameters 

/*
void greet(String name,[String? message]){
    print("hello $message $name");
}

void main(){
greet("abhi");
greet("abhi","sharma");
}
*/


//named optional parameters 
/*void greet({String?name, int?age}){
    print("$name  $age");
}
void main(){
greet(name:"abhi", age:30);
}
*/


/*default parameter values
void greet({required String name}){
print("$name");
}
void main(){
    greet(name:"Ji sir");
}*/




//oops

class Student{
    String name;
    int age;

    Student(this.name, this.age);
    void display(){
        print("Name: $name, Age: $age");
    }
}

void main(){
    Student s1=Student("Abhishek", 30);
    s1.display();
}

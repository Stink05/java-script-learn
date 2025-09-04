let student={
    name :"omkar",
    mobile : 7875445588,
    marks : 87,
    result:function(){
        if (this.marks>=80){
            this.status="passed"  //store result into object
            //console.log("passed")  //shown in console, wont store in object
        } else{
                this.status="low"
            }
    }
}
student.result();
console.log(student);
//////بستخدمها في حال بدي اجمع اكثر من ميثود سوا 
let obj1={
    prop1:1,
    meth1: function(){
        return this.prop1;
    }
}
let obj2={
    prop2:2,
    meth2: function(){
        return this.prop2;
    }
}

let targetObject={
    prop1:100, 
    prop3:5,
    
};
let finalObject=Object.assign(targetObject,obj1,obj2);
finalObject.prop1=200; ////باخذ اخر رقم موجود فيها مش الي قبل 
finalObject.prop2=4;
console.log(finalObject)


let NewObject=Object.assign({},obj1,{prop5:6,prop6:9})////هون عملت وحدة جديدة بنفسها
console.log(NewObject);
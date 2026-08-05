function counter(){
    let count=0;
    return function(){
       console.log(++count);
    }
}
let increment = counter()
increment()
increment()
increment()
increment()
increment()
increment()
increment()
increment()
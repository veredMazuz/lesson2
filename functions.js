// חלק א
//1
function square(n){
   return n*n
}

console.log(square(5))
//2
function greet(name, greeting="שלום"){
console.log(`${greeting} ${name}`)
}

greet("דנה") 
greet("דנה", "בוקר טוב") 
//3
const calculate=(a, b, operation) => operation(a,b)
console.log(calculate(6,3,(x,y) => x+y))
console.log(calculate(6,3,(x,y) => x-y))
console.log(calculate(6,3,(x,y) => x*y))

  

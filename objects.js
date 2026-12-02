//חלק ב
const book={
price:30,
pages:100,
author:"tamar",
title:"my book",

}
console.log(`${book.title} מס עמודים ${book.pages}`)
book.inStock= true
book.price=50
console.log(book)

function  bookCard(book){
return `<div>
<h2> 📘 ${book.title}</h2>
<p>${book.author}</p>
<p>${book.pages} עמודים </P>
<p>💰 ${book.price} ש"ח</p>
</div>`
}


function createBook(title, author, pages, price = 50){

return{title:title,author:author ,pages:pages ,price:price}
}

const b2=createBook("the boy", "rachel" , 59)
console.log(b2)

document.body.innerHTML = `<div style="display:flex; gap:20px">
${bookCard(book)}
$${bookCard(b2)}
</div>`;
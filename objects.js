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
document.body.innerHTML= bookCard(book)
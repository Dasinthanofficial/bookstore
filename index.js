

class Author {

    constructor(name) {
        this.name = name;
    }
}

class Book {
    constructor(author, title, price) {

        this.title = title;
        this.price = price;
        this.author = author;
    }
    getDetails() {
        console.log(`Book title : ${this.title} By : ${this.author.name} Price : ${this.price}`);
    }
}

class Library {
    constructor(list) {
        this.list = list;
        this.libraryArray = [];

    }
    addBook() {
        this.libraryArray.push(Book);
    }

    removeBook() {
        this.libraryArray.splice(1, 1)[0];

    }

    showBooks() {



        if (this.libraryArray.length === 0) {
            console.log("Books not avaible");

        }
        else {
            this.libraryArray.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getDetails()}`);
            });
        }





    }

 
}
   class User {
    constructor(userName) {
        this.userName = userName;
        this.userArray = [];

    }

    userBuy() {
        console.log(`${this.userArray.push(removeBook())}`);
    }


}


const Library = new [
    
   new Book("the great gatsby", new author("F. Scott Fitzgerald"),10) ,
   new Book("1984", new author("george orwell"),15) ,
   new Book("to kill a mockingbird", new author("harper lee"),12) ,
   new Book("the catcher in the rye", new author("J.D.salinger"),14) ,
   new Book("pride and prejudice", new author("jane austen"),8) ,
   new Book("the habbit", new author("J.R.R. Tolkien"),8) ,
   new Book("war and peace", new author("leo tolstoy"),25) ,
   new Book("the odyssey", new author("homer"),18) ,
   new Book("the divine comedy", new author("dante alighieri"),22) ,
   new Book("the brothers karamazov", new author("fyodor dostoevsky"),30) ,

]
ibrary.showBook();

    const userName = prompt("enter your name");
    const User = newUser(userName);
    
    let choice = parseInt(prompt("enter the number of the book "));
    
    if(choice >=1 && choice <=library.length){
        const bookBuy = library.removeBook(choice-1);
        User.buy(bookBuy);
    }
    else{
        console.log("");
    }
    User.showBook();
    library.showBook();

  


class BookManager {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        if (!book) return false;
        if (this.isBookExists(book.title)) return false;
        this.books.push(book);
        return true;
    }

    getAllBooks() {
        return [...this.books];
    }

    removeBook(title) {
        const index = this.books.findIndex(b => b.title.toLowerCase() === title.toLowerCase());
        if (index !== -1) {
            this.books.splice(index, 1);
            return true;
        }
        return false;
    }

    findBooksByAuthor(author) {
        return this.books.filter(b => b.author.toLowerCase() === author.toLowerCase());
    }

    getBookCount() {
        return this.books.length;
    }

    isBookExists(title) {
        return this.books.some(b => b.title.toLowerCase() === title.toLowerCase());
    }

    clearBooks() {
        this.books = [];
    }
}

module.exports = BookManager;

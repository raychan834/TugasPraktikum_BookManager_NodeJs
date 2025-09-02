class Book {
    constructor(title, author, year) {
        if (!title || title.trim() === "") {
            throw new Error("Judul tidak boleh kosong");
        }
        if (!author || author.trim() === "") {
            throw new Error("Penulis tidak boleh kosong");
        }
        if (year <= 0) {
            throw new Error("Tahun harus lebih besar dari 0");
        }

        this.title = title;
        this.author = author;
        this.year = year;
    }
}

module.exports = Book;

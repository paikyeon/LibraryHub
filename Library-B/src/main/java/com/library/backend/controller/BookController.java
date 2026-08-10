package com.library.backend.controller;

import com.library.backend.entity.Book;
import com.library.backend.service.BookService;
import com.library.backend.dto.UserRequest;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/books")
@CrossOrigin(origins = "http://localhost:5173")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @PostMapping
    public Book saveBook(@RequestBody Book book) {
        return bookService.saveBook(book);
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable Long id) {
        bookService.deleteBook(id);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id,
                           @RequestBody Book book) {
        return bookService.updateBook(id, book);
    }

    @GetMapping("/search")
    public List<Book> searchBooks(@RequestParam String title) {
        return bookService.searchBooks(title);
    }

    @PutMapping("/{id}/borrow")
    public Book borrowBook(
            @PathVariable Long id,
            @RequestBody UserRequest request) {

        return bookService.borrowBook(id, request.getUsername());
    }

    @PutMapping("/{id}/return")
    public Book returnBook(
            @PathVariable Long id,
            @RequestBody UserRequest request) {

        return bookService.returnBook(id, request.getUsername());
    }
}
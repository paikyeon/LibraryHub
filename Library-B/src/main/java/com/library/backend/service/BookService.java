package com.library.backend.service;

import com.library.backend.entity.Book;
import com.library.backend.repository.BookRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }
    public Book saveBook(Book book) {
        return bookRepository.save(book);
    }
    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }
    public void deleteBook(Long id) {
        bookRepository.deleteById(id);
    }
    public Book updateBook(Long id, Book updatedBook) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("책을 찾을 수 없습니다."));
        book.setTitle(updatedBook.getTitle());
        book.setAuthor(updatedBook.getAuthor());
        return bookRepository.save(book);
    }
    public List<Book> searchBooks(String title) {
        return bookRepository.findByTitleContaining(title);
    }
    public Book borrowBook(Long id, String username) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("책을 찾을 수 없습니다."));
        book.setBorrowed(true);
        book.setBorrowedBy(username);
        return bookRepository.save(book);
    }
    public Book returnBook(Long id, String username) {

        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("책을 찾을 수 없습니다."));
        if (!username.equals(book.getBorrowedBy())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "본인이 대출한 도서만 반납할 수 있습니다."
            );
        }
        book.setBorrowed(false);
        book.setBorrowedBy(null);   // 대출자 정보 초기화

        return bookRepository.save(book);
    }
}
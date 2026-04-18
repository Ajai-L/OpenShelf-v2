package com.openshelf.backend.service;

import com.openshelf.backend.domain.Book;
import com.openshelf.backend.domain.BookStatus;
import com.openshelf.backend.domain.Role;
import com.openshelf.backend.domain.User;
import com.openshelf.backend.dto.BookCreateRequest;
import com.openshelf.backend.dto.BookDto;
import com.openshelf.backend.repository.BookRepository;
import com.openshelf.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class BookService {

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private UserRepository userRepository;

    public Page<BookDto> getAllAvailableBooks(Pageable pageable, String search) {
        Page<Book> books;
        if (search != null && !search.trim().isEmpty()) {
            books = bookRepository.searchAvailableBooks(search.trim(), pageable);
        } else {
            books = bookRepository.findAllByStatus(BookStatus.AVAILABLE, pageable);
        }
        return books.map(this::convertToDto);
    }

    public BookDto getBookById(UUID id) {
        Book book = bookRepository.findById(id).orElseThrow(() -> new RuntimeException("Book not found"));
        return convertToDto(book);
    }

    public BookDto createBook(BookCreateRequest request) {
        User currentUser = getCurrentUser();

        Book book = new Book();
        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setDescription(request.getDescription());
        book.setCondition(request.getCondition());
        book.setStatus(BookStatus.AVAILABLE);
        book.setOwner(currentUser);

        book = bookRepository.save(book);
        return convertToDto(book);
    }

    public BookDto updateBook(UUID id, BookCreateRequest request) {
        Book book = bookRepository.findById(id).orElseThrow(() -> new RuntimeException("Book not found"));
        User currentUser = getCurrentUser();

        if (!book.getOwner().getId().equals(currentUser.getId()) && !currentUser.getRole().equals(Role.ADMIN)) {
            throw new RuntimeException("You can only update your own books");
        }

        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setDescription(request.getDescription());
        book.setCondition(request.getCondition());

        book = bookRepository.save(book);
        return convertToDto(book);
    }

    public void deleteBook(UUID id) {
        Book book = bookRepository.findById(id).orElseThrow(() -> new RuntimeException("Book not found"));
        User currentUser = getCurrentUser();

        if (!book.getOwner().getId().equals(currentUser.getId()) && !currentUser.getRole().equals(Role.ADMIN)) {
            throw new RuntimeException("You can only delete your own books");
        }

        bookRepository.delete(book);
    }

    public List<BookDto> getMyBooks() {
        User currentUser = getCurrentUser();
        return getBooksByOwner(currentUser.getId());
    }

    private List<BookDto> getBooksByOwner(UUID ownerId) {
        List<Book> books = bookRepository.findByOwnerId(ownerId);
        return books.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    private BookDto convertToDto(Book book) {
        return new BookDto(
                book.getId(),
                book.getTitle(),
                book.getAuthor(),
                book.getDescription(),
                book.getCondition(),
                book.getStatus(),
                book.getOwner().getId(),
                book.getOwner().getUsername(),
                book.getCreatedAt(),
                book.getUpdatedAt()
        );
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
    }
}
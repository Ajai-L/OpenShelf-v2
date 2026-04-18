package com.openshelf.backend.repository;

import com.openshelf.backend.domain.Book;
import com.openshelf.backend.domain.BookStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface BookRepository extends JpaRepository<Book, UUID> {
    List<Book> findByOwnerId(UUID ownerId);
    Page<Book> findAllByStatus(BookStatus status, Pageable pageable);

    @Query("SELECT b FROM Book b WHERE b.status = 'AVAILABLE' AND " +
           "(LOWER(b.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(b.author) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<Book> searchAvailableBooks(@Param("query") String query, Pageable pageable);
}
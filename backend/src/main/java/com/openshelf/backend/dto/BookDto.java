package com.openshelf.backend.dto;

import com.openshelf.backend.domain.BookCondition;
import com.openshelf.backend.domain.BookStatus;

import java.time.Instant;
import java.util.UUID;

public class BookDto {

    private UUID id;
    private String title;
    private String author;
    private String description;
    private BookCondition condition;
    private BookStatus status;
    private UUID ownerId;
    private String ownerUsername;
    private Instant createdAt;
    private Instant updatedAt;

    // Constructors
    public BookDto() {}

    public BookDto(UUID id, String title, String author, String description,
                   BookCondition condition, BookStatus status, UUID ownerId,
                   String ownerUsername, Instant createdAt, Instant updatedAt) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.description = description;
        this.condition = condition;
        this.status = status;
        this.ownerId = ownerId;
        this.ownerUsername = ownerUsername;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters and setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public BookCondition getCondition() { return condition; }
    public void setCondition(BookCondition condition) { this.condition = condition; }

    public BookStatus getStatus() { return status; }
    public void setStatus(BookStatus status) { this.status = status; }

    public UUID getOwnerId() { return ownerId; }
    public void setOwnerId(UUID ownerId) { this.ownerId = ownerId; }

    public String getOwnerUsername() { return ownerUsername; }
    public void setOwnerUsername(String ownerUsername) { this.ownerUsername = ownerUsername; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
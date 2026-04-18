package com.openshelf.backend.dto;

import com.openshelf.backend.domain.ExchangeStatus;

import java.time.Instant;
import java.util.UUID;

public class ExchangeRequestDto {

    private UUID id;
    private ExchangeStatus status;
    private UUID requesterId;
    private String requesterUsername;
    private UUID receiverId;
    private String receiverUsername;
    private UUID requestedBookId;
    private String requestedBookTitle;
    private UUID offeredBookId;
    private String offeredBookTitle;
    private Instant createdAt;
    private Instant updatedAt;

    // Constructors
    public ExchangeRequestDto() {}

    public ExchangeRequestDto(UUID id, ExchangeStatus status, UUID requesterId, String requesterUsername,
                              UUID receiverId, String receiverUsername, UUID requestedBookId, String requestedBookTitle,
                              UUID offeredBookId, String offeredBookTitle, Instant createdAt, Instant updatedAt) {
        this.id = id;
        this.status = status;
        this.requesterId = requesterId;
        this.requesterUsername = requesterUsername;
        this.receiverId = receiverId;
        this.receiverUsername = receiverUsername;
        this.requestedBookId = requestedBookId;
        this.requestedBookTitle = requestedBookTitle;
        this.offeredBookId = offeredBookId;
        this.offeredBookTitle = offeredBookTitle;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters and setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public ExchangeStatus getStatus() { return status; }
    public void setStatus(ExchangeStatus status) { this.status = status; }

    public UUID getRequesterId() { return requesterId; }
    public void setRequesterId(UUID requesterId) { this.requesterId = requesterId; }

    public String getRequesterUsername() { return requesterUsername; }
    public void setRequesterUsername(String requesterUsername) { this.requesterUsername = requesterUsername; }

    public UUID getReceiverId() { return receiverId; }
    public void setReceiverId(UUID receiverId) { this.receiverId = receiverId; }

    public String getReceiverUsername() { return receiverUsername; }
    public void setReceiverUsername(String receiverUsername) { this.receiverUsername = receiverUsername; }

    public UUID getRequestedBookId() { return requestedBookId; }
    public void setRequestedBookId(UUID requestedBookId) { this.requestedBookId = requestedBookId; }

    public String getRequestedBookTitle() { return requestedBookTitle; }
    public void setRequestedBookTitle(String requestedBookTitle) { this.requestedBookTitle = requestedBookTitle; }

    public UUID getOfferedBookId() { return offeredBookId; }
    public void setOfferedBookId(UUID offeredBookId) { this.offeredBookId = offeredBookId; }

    public String getOfferedBookTitle() { return offeredBookTitle; }
    public void setOfferedBookTitle(String offeredBookTitle) { this.offeredBookTitle = offeredBookTitle; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
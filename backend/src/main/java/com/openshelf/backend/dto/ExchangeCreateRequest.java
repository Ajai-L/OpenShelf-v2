package com.openshelf.backend.dto;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public class ExchangeCreateRequest {

    @NotNull(message = "Requested book ID is required")
    private UUID requestedBookId;

    private UUID offeredBookId; // Optional for pure giveaways

    // Getters and setters
    public UUID getRequestedBookId() { return requestedBookId; }
    public void setRequestedBookId(UUID requestedBookId) { this.requestedBookId = requestedBookId; }

    public UUID getOfferedBookId() { return offeredBookId; }
    public void setOfferedBookId(UUID offeredBookId) { this.offeredBookId = offeredBookId; }
}
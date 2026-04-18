package com.openshelf.backend.dto;

import com.openshelf.backend.domain.ExchangeStatus;
import jakarta.validation.constraints.NotNull;

public class ExchangeStatusUpdateRequest {

    @NotNull(message = "Status is required")
    private ExchangeStatus status;

    // Getters and setters
    public ExchangeStatus getStatus() { return status; }
    public void setStatus(ExchangeStatus status) { this.status = status; }
}
package com.openshelf.backend.repository;

import com.openshelf.backend.domain.ExchangeRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ExchangeRequestRepository extends JpaRepository<ExchangeRequest, UUID> {
    List<ExchangeRequest> findByRequesterId(UUID requesterId);
    List<ExchangeRequest> findByReceiverId(UUID receiverId);
    List<ExchangeRequest> findByRequestedBookId(UUID bookId);
}
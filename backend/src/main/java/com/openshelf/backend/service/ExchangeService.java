package com.openshelf.backend.service;

import com.openshelf.backend.domain.*;
import com.openshelf.backend.dto.ExchangeCreateRequest;
import com.openshelf.backend.dto.ExchangeRequestDto;
import com.openshelf.backend.dto.ExchangeStatusUpdateRequest;
import com.openshelf.backend.repository.BookRepository;
import com.openshelf.backend.repository.ExchangeRequestRepository;
import com.openshelf.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ExchangeService {

    @Autowired
    private ExchangeRequestRepository exchangeRequestRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private UserRepository userRepository;

    public ExchangeRequestDto createExchangeRequest(ExchangeCreateRequest request) {
        User currentUser = getCurrentUser();
        Book requestedBook = bookRepository.findById(request.getRequestedBookId())
                .orElseThrow(() -> new RuntimeException("Requested book not found"));

        if (!requestedBook.getStatus().equals(BookStatus.AVAILABLE)) {
            throw new RuntimeException("Book is not available for exchange");
        }

        if (requestedBook.getOwner().getId().equals(currentUser.getId())) {
            throw new RuntimeException("You cannot request your own book");
        }

        Book offeredBook = null;
        if (request.getOfferedBookId() != null) {
            offeredBook = bookRepository.findById(request.getOfferedBookId())
                    .orElseThrow(() -> new RuntimeException("Offered book not found"));
            if (!offeredBook.getOwner().getId().equals(currentUser.getId())) {
                throw new RuntimeException("You can only offer your own books");
            }
        }

        ExchangeRequest exchangeRequest = new ExchangeRequest();
        exchangeRequest.setStatus(ExchangeStatus.PENDING);
        exchangeRequest.setRequester(currentUser);
        exchangeRequest.setReceiver(requestedBook.getOwner());
        exchangeRequest.setRequestedBook(requestedBook);
        exchangeRequest.setOfferedBook(offeredBook);

        exchangeRequest = exchangeRequestRepository.save(exchangeRequest);

        // Update book status to pending
        requestedBook.setStatus(BookStatus.PENDING);
        bookRepository.save(requestedBook);

        if (offeredBook != null) {
            offeredBook.setStatus(BookStatus.PENDING);
            bookRepository.save(offeredBook);
        }

        return convertToDto(exchangeRequest);
    }

    public List<ExchangeRequestDto> getMyExchanges() {
        User currentUser = getCurrentUser();
        List<ExchangeRequest> requests = exchangeRequestRepository.findByRequesterId(currentUser.getId());
        requests.addAll(exchangeRequestRepository.findByReceiverId(currentUser.getId()));
        return requests.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    public ExchangeRequestDto updateExchangeStatus(UUID id, ExchangeStatusUpdateRequest request) {
        ExchangeRequest exchangeRequest = exchangeRequestRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Exchange request not found"));

        User currentUser = getCurrentUser();
        if (!exchangeRequest.getReceiver().getId().equals(currentUser.getId())) {
            throw new RuntimeException("Only the receiver can update the exchange status");
        }

        if (!exchangeRequest.getStatus().equals(ExchangeStatus.PENDING)) {
            throw new RuntimeException("Exchange request is not pending");
        }

        exchangeRequest.setStatus(request.getStatus());
        exchangeRequest = exchangeRequestRepository.save(exchangeRequest);

        // Update book statuses based on the new status
        if (request.getStatus().equals(ExchangeStatus.ACCEPTED)) {
            exchangeRequest.getRequestedBook().setStatus(BookStatus.EXCHANGED);
            bookRepository.save(exchangeRequest.getRequestedBook());

            if (exchangeRequest.getOfferedBook() != null) {
                exchangeRequest.getOfferedBook().setStatus(BookStatus.EXCHANGED);
                bookRepository.save(exchangeRequest.getOfferedBook());
            }
        } else if (request.getStatus().equals(ExchangeStatus.REJECTED) || request.getStatus().equals(ExchangeStatus.CANCELLED)) {
            exchangeRequest.getRequestedBook().setStatus(BookStatus.AVAILABLE);
            bookRepository.save(exchangeRequest.getRequestedBook());

            if (exchangeRequest.getOfferedBook() != null) {
                exchangeRequest.getOfferedBook().setStatus(BookStatus.AVAILABLE);
                bookRepository.save(exchangeRequest.getOfferedBook());
            }
        }

        return convertToDto(exchangeRequest);
    }

    private ExchangeRequestDto convertToDto(ExchangeRequest request) {
        return new ExchangeRequestDto(
                request.getId(),
                request.getStatus(),
                request.getRequester().getId(),
                request.getRequester().getUsername(),
                request.getReceiver().getId(),
                request.getReceiver().getUsername(),
                request.getRequestedBook().getId(),
                request.getRequestedBook().getTitle(),
                request.getOfferedBook() != null ? request.getOfferedBook().getId() : null,
                request.getOfferedBook() != null ? request.getOfferedBook().getTitle() : null,
                request.getCreatedAt(),
                request.getUpdatedAt()
        );
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username).orElseThrow(() -> new RuntimeException("User not found"));
    }
}
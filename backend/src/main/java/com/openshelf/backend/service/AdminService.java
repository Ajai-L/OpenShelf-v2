package com.openshelf.backend.service;

import com.openshelf.backend.dto.AdminStatsDto;
import com.openshelf.backend.repository.BookRepository;
import com.openshelf.backend.repository.ExchangeRequestRepository;
import com.openshelf.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookRepository bookRepository;

    @Autowired
    private ExchangeRequestRepository exchangeRequestRepository;

    public AdminStatsDto getStats() {
        long totalUsers = userRepository.count();
        long totalBooks = bookRepository.count();
        long totalExchanges = exchangeRequestRepository.count();

        return new AdminStatsDto(totalUsers, totalBooks, totalExchanges);
    }
}
package com.openshelf.backend.controller;

import com.openshelf.backend.dto.ExchangeCreateRequest;
import com.openshelf.backend.dto.ExchangeRequestDto;
import com.openshelf.backend.dto.ExchangeStatusUpdateRequest;
import com.openshelf.backend.service.ExchangeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/exchanges")
public class ExchangeController {

    @Autowired
    private ExchangeService exchangeService;

    @PostMapping
    public ResponseEntity<ExchangeRequestDto> createExchange(@Valid @RequestBody ExchangeCreateRequest request) {
        ExchangeRequestDto exchange = exchangeService.createExchangeRequest(request);
        return ResponseEntity.ok(exchange);
    }

    @GetMapping("/me")
    public ResponseEntity<List<ExchangeRequestDto>> getMyExchanges() {
        List<ExchangeRequestDto> exchanges = exchangeService.getMyExchanges();
        return ResponseEntity.ok(exchanges);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ExchangeRequestDto> updateExchangeStatus(
            @PathVariable UUID id,
            @Valid @RequestBody ExchangeStatusUpdateRequest request) {
        ExchangeRequestDto exchange = exchangeService.updateExchangeStatus(id, request);
        return ResponseEntity.ok(exchange);
    }
}
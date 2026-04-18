package com.openshelf.backend.dto;

public class AdminStatsDto {

    private long totalUsers;
    private long totalBooks;
    private long totalExchanges;

    public AdminStatsDto(long totalUsers, long totalBooks, long totalExchanges) {
        this.totalUsers = totalUsers;
        this.totalBooks = totalBooks;
        this.totalExchanges = totalExchanges;
    }

    // Getters and setters
    public long getTotalUsers() { return totalUsers; }
    public void setTotalUsers(long totalUsers) { this.totalUsers = totalUsers; }

    public long getTotalBooks() { return totalBooks; }
    public void setTotalBooks(long totalBooks) { this.totalBooks = totalBooks; }

    public long getTotalExchanges() { return totalExchanges; }
    public void setTotalExchanges(long totalExchanges) { this.totalExchanges = totalExchanges; }
}
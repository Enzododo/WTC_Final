package com.financetracker.repository;

import com.financetracker.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    List<Transaction> findByUserIdOrderByTransactionDateDesc(String userId);

    List<Transaction> findByUserIdAndCategory_CategoryId(String userId, Long categoryId);

    List<Transaction> findByUserIdAndTransactionDateBetween(String userId, LocalDate start, LocalDate end);
}

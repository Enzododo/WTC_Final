package com.financetracker.service;

import com.financetracker.dto.TransactionDTO;
import com.financetracker.entity.Category;
import com.financetracker.entity.Transaction;
import com.financetracker.exception.ResourceNotFoundException;
import com.financetracker.repository.CategoryRepository;
import com.financetracker.repository.TransactionRepository;
import com.financetracker.security.CurrentUser;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final CategoryRepository categoryRepository;

    public List<TransactionDTO> getTransactionsForCurrentUser() {
        String uid = CurrentUser.uid();
        return transactionRepository.findByUserIdOrderByTransactionDateDesc(uid).stream()
                .map(this::toDTO)
                .toList();
    }

    public TransactionDTO createTransaction(TransactionDTO dto) {
        String uid = CurrentUser.uid();

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + dto.getCategoryId()));

        Transaction transaction = Transaction.builder()
                .userId(uid)
                .category(category)
                .amount(dto.getAmount())
                .transactionDate(dto.getTransactionDate())
                .description(dto.getDescription())
                .build();

        return toDTO(transactionRepository.save(transaction));
    }

    public TransactionDTO updateTransaction(Long id, TransactionDTO dto) {
        String uid = CurrentUser.uid();

        Transaction transaction = transactionRepository.findById(id)
                .filter(t -> t.getUserId().equals(uid))
                .orElseThrow(() -> new ResourceNotFoundException("Transaction not found with id: " + id));

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + dto.getCategoryId()));

        transaction.setCategory(category);
        transaction.setAmount(dto.getAmount());
        transaction.setTransactionDate(dto.getTransactionDate());
        transaction.setDescription(dto.getDescription());

        return toDTO(transactionRepository.save(transaction));
    }

    public void deleteTransaction(Long id) {
        String uid = CurrentUser.uid();

        Transaction transaction = transactionRepository.findById(id)
                .filter(t -> t.getUserId().equals(uid))
                .orElseThrow(() -> new ResourceNotFoundException("Transaction not found with id: " + id));

        transactionRepository.delete(transaction);
    }

    private TransactionDTO toDTO(Transaction t) {
        return TransactionDTO.builder()
                .transactionId(t.getTransactionId())
                .userId(t.getUserId())
                .categoryId(t.getCategory().getCategoryId())
                .categoryName(t.getCategory().getCategoryName())
                .categoryType(t.getCategory().getType())
                .amount(t.getAmount())
                .transactionDate(t.getTransactionDate())
                .description(t.getDescription())
                .build();
    }
}

package com.financetracker.dto;

import com.financetracker.entity.CategoryType;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request/response payload for a transaction. userId is never accepted from the
 * client - it is always derived server-side (see CurrentUser).
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TransactionDTO {

    private Long transactionId;

    private String userId;

    @NotNull(message = "categoryId is required")
    private Long categoryId;

    private String categoryName;

    private CategoryType categoryType;

    @NotNull(message = "amount is required")
    @DecimalMin(value = "0.01", message = "amount must be greater than 0")
    private BigDecimal amount;

    @NotNull(message = "transactionDate is required")
    private LocalDate transactionDate;

    private String description;
}

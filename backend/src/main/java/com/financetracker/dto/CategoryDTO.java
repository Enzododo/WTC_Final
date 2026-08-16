package com.financetracker.dto;

import com.financetracker.entity.CategoryType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryDTO {

    private Long categoryId;

    @NotBlank(message = "Category name is required")
    private String categoryName;

    @NotNull(message = "Type is required (INCOME or EXPENSE)")
    private CategoryType type;
}

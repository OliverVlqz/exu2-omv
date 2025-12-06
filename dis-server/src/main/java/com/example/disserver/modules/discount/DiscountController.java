package com.example.disserver.modules.discount;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.disserver.utils.APIResponse;

@RestController
@RequestMapping("/api-discount")
@CrossOrigin(origins = "*")
@AllArgsConstructor
public class DiscountController {
    private DiscountService discountService;

    @PostMapping("")
    public ResponseEntity<APIResponse> calculateDiscount(@RequestBody DiscountDTO dto) {
        return discountService.calculateDiscount(dto);
    }
}

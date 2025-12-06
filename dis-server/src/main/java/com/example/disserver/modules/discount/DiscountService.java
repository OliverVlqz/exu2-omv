package com.example.disserver.modules.discount;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import com.example.disserver.utils.APIResponse;

@Service
public class DiscountService {
    public ResponseEntity<APIResponse> calculateDiscount(DiscountDTO dto) {
        Double discountAmount = dto.getAmount() * (dto.getDiscountPercentage() / 100);
        Double finalAmount = dto.getAmount() - discountAmount;

        String result = String.format("Cantidad original: $%.2f, Descuento (%.2f%%): $%.2f, Total final: $%.2f",
                dto.getAmount(), dto.getDiscountPercentage(), discountAmount, finalAmount);

        APIResponse body = new APIResponse(
                "Operación exitosa",
                result,
                HttpStatus.OK
        );

        return new ResponseEntity<>(body, body.getStatus());
    }
}

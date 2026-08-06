package com.tarot.api.domain.card.controller;

import com.tarot.api.common.response.ApiResponse;
import com.tarot.api.domain.card.dto.CardResponse;
import com.tarot.api.domain.card.entity.Arcana;
import com.tarot.api.domain.card.repository.CardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class CardController {

    private final CardRepository cardRepository;

    @GetMapping("/api/cards")
    public ApiResponse<List<CardResponse>> getCards(@RequestParam(required = false) Arcana arcana) {
        List<CardResponse> cards = (arcana != null ? cardRepository.findByArcana(arcana) : cardRepository.findAll())
                .stream()
                .map(CardResponse::from)
                .toList();
        return ApiResponse.success(cards);
    }
}

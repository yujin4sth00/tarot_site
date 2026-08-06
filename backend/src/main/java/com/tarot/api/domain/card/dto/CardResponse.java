package com.tarot.api.domain.card.dto;

import com.tarot.api.domain.card.entity.Card;
import com.tarot.api.domain.card.entity.CardKeyword;
import com.tarot.api.domain.card.entity.Orientation;

import java.util.List;

public record CardResponse(
        Long id,
        String nameKo,
        String nameEn,
        String arcana,
        String suit,
        int number,
        String imageUrl,
        Keywords keywords
) {

    public record Keywords(List<String> upright, List<String> reversed) {
    }

    public static CardResponse from(Card card) {
        List<String> upright = card.getKeywords().stream()
                .filter(keyword -> keyword.getOrientation() == Orientation.UPRIGHT)
                .map(CardKeyword::getKeyword)
                .toList();
        List<String> reversed = card.getKeywords().stream()
                .filter(keyword -> keyword.getOrientation() == Orientation.REVERSED)
                .map(CardKeyword::getKeyword)
                .toList();

        return new CardResponse(
                card.getId(),
                card.getNameKo(),
                card.getNameEn(),
                card.getArcana().name(),
                card.getSuit() == null ? null : card.getSuit().name(),
                card.getNumber(),
                card.getImageUrl(),
                new Keywords(upright, reversed)
        );
    }
}

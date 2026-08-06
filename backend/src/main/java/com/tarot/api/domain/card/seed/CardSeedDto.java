package com.tarot.api.domain.card.seed;

import java.util.List;

public record CardSeedDto(
        String nameKo,
        String nameEn,
        String arcana,
        String suit,
        int number,
        Keywords keywords,
        String imageUrl
) {
    public record Keywords(List<String> upright, List<String> reversed) {
    }
}

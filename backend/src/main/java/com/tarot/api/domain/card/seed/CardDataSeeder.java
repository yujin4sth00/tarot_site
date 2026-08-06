package com.tarot.api.domain.card.seed;

import tools.jackson.databind.ObjectMapper;
import com.tarot.api.domain.card.entity.Arcana;
import com.tarot.api.domain.card.entity.Card;
import com.tarot.api.domain.card.entity.CardKeyword;
import com.tarot.api.domain.card.entity.Orientation;
import com.tarot.api.domain.card.entity.Suit;
import com.tarot.api.domain.card.repository.CardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;

@Component
@RequiredArgsConstructor
public class CardDataSeeder implements ApplicationRunner {

    private static final String SEED_FILE = "data/tarot-cards.json";

    private final CardRepository cardRepository;
    private final ObjectMapper objectMapper;

    @Override
    public void run(ApplicationArguments args) throws Exception {
        if (cardRepository.count() > 0) {
            return;
        }

        try (InputStream input = new ClassPathResource(SEED_FILE).getInputStream()) {
            List<CardSeedDto> seedData = objectMapper.readValue(
                    input,
                    objectMapper.getTypeFactory().constructCollectionType(List.class, CardSeedDto.class)
            );

            seedData.forEach(dto -> cardRepository.save(toCard(dto)));
        }
    }

    private Card toCard(CardSeedDto dto) {
        Card card = Card.builder()
                .nameKo(dto.nameKo())
                .nameEn(dto.nameEn())
                .arcana(Arcana.valueOf(dto.arcana()))
                .suit(dto.suit() == null ? null : Suit.valueOf(dto.suit()))
                .number(dto.number())
                .imageUrl(dto.imageUrl())
                .build();

        dto.keywords().upright().forEach(keyword ->
                card.addKeyword(CardKeyword.builder()
                        .orientation(Orientation.UPRIGHT)
                        .keyword(keyword)
                        .build()));

        dto.keywords().reversed().forEach(keyword ->
                card.addKeyword(CardKeyword.builder()
                        .orientation(Orientation.REVERSED)
                        .keyword(keyword)
                        .build()));

        return card;
    }
}

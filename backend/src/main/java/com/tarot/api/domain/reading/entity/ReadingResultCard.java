package com.tarot.api.domain.reading.entity;

import com.tarot.api.domain.card.entity.Card;
import com.tarot.api.domain.card.entity.Orientation;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "reading_result_card")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class ReadingResultCard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    private ReadingSession session;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "card_id", nullable = false)
    private Card card;

    @Column(name = "position_index", nullable = false)
    private Integer positionIndex;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Orientation orientation;

    @Builder
    public ReadingResultCard(Card card, Integer positionIndex, Orientation orientation) {
        this.card = card;
        this.positionIndex = positionIndex;
        this.orientation = orientation;
    }

    void assignSession(ReadingSession session) {
        this.session = session;
    }
}

package com.tarot.api.domain.reading.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "reading_session")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class ReadingSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String theme;

    @Enumerated(EnumType.STRING)
    @Column(name = "spread_type", nullable = false, length = 20)
    private SpreadType spreadType;

    @Column(columnDefinition = "TEXT")
    private String question;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "session", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ReadingResultCard> resultCards = new ArrayList<>();

    @Builder
    public ReadingSession(String theme, SpreadType spreadType, String question) {
        this.theme = theme;
        this.spreadType = spreadType;
        this.question = question;
    }

    public void addResultCard(ReadingResultCard resultCard) {
        resultCards.add(resultCard);
        resultCard.assignSession(this);
    }
}

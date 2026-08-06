package com.tarot.api.domain.card.entity;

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

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "card")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name_ko", nullable = false, length = 50)
    private String nameKo;

    @Column(name = "name_en", nullable = false, length = 50)
    private String nameEn;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Arcana arcana;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private Suit suit;

    @Column(nullable = false)
    private Integer number;

    @Column(name = "image_url")
    private String imageUrl;

    @OneToMany(mappedBy = "card", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CardKeyword> keywords = new ArrayList<>();

    @Builder
    public Card(String nameKo, String nameEn, Arcana arcana, Suit suit, Integer number, String imageUrl) {
        this.nameKo = nameKo;
        this.nameEn = nameEn;
        this.arcana = arcana;
        this.suit = suit;
        this.number = number;
        this.imageUrl = imageUrl;
    }

    public void addKeyword(CardKeyword keyword) {
        keywords.add(keyword);
        keyword.assignCard(this);
    }
}

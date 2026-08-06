package com.tarot.api.domain.card.repository;

import com.tarot.api.domain.card.entity.Arcana;
import com.tarot.api.domain.card.entity.Card;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CardRepository extends JpaRepository<Card, Long> {

    List<Card> findByArcana(Arcana arcana);
}

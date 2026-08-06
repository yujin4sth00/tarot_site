package com.tarot.api.domain.reading.repository;

import com.tarot.api.domain.reading.entity.ReadingSession;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReadingSessionRepository extends JpaRepository<ReadingSession, Long> {
}

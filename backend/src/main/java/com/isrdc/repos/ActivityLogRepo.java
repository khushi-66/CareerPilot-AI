



package com.isrdc.repos;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.isrdc.entities.ActivityLog;

public interface ActivityLogRepo extends JpaRepository<ActivityLog, Integer> {

    @Query(
        value = """
            SELECT a FROM ActivityLog a
            WHERE a.user.userId = :userId
            AND (
                :action IS NULL OR :action = ''
                OR LOWER(a.action) LIKE LOWER(CONCAT('%', :action, '%'))
            )
            AND (
                :search IS NULL OR :search = ''
                OR LOWER(a.description) LIKE LOWER(CONCAT('%', :search, '%'))
                OR LOWER(a.action) LIKE LOWER(CONCAT('%', :search, '%'))
            )
            """,

        countQuery = """
            SELECT COUNT(a) FROM ActivityLog a
            WHERE a.user.userId = :userId
            AND (
                :action IS NULL OR :action = ''
                OR LOWER(a.action) LIKE LOWER(CONCAT('%', :action, '%'))
            )
            AND (
                :search IS NULL OR :search = ''
                OR LOWER(a.description) LIKE LOWER(CONCAT('%', :search, '%'))
                OR LOWER(a.action) LIKE LOWER(CONCAT('%', :search, '%'))
            )
            """
    )
    Page<ActivityLog> findActivities(
            @Param("userId") Integer userId,
            @Param("action") String action,
            @Param("search") String search,
            Pageable pageable
    );
}



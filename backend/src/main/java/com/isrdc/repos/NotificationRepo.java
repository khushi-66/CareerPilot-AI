package com.isrdc.repos;

import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.isrdc.entities.Notification;

public interface NotificationRepo extends JpaRepository<Notification, Integer> {

    public List<Notification> findAllByUserUserId(Integer userid);

    public long countByUser_UserIdAndIsRead(Integer userId, String isRead);

    List<Notification> findByUser_UserIdAndIsRead(
            Integer userId, String isRead);

    Optional<Notification> findByNotificationId(Integer notificationId);

    @Query(
        value = """
            SELECT n FROM Notification n
            WHERE n.user.userId = :userId
            AND (
                :filter IS NULL OR :filter = ''
                OR LOWER(n.isRead) = LOWER(:filter)
            )
            AND (
                :search IS NULL OR :search = ''
                OR LOWER(n.title) LIKE LOWER(CONCAT('%', :search, '%'))
                OR LOWER(n.message) LIKE LOWER(CONCAT('%', :search, '%'))
            )
            """,
        countQuery = """
            SELECT COUNT(n) FROM Notification n
            WHERE n.user.userId = :userId
            AND (
                :filter IS NULL OR :filter = ''
                OR LOWER(n.isRead) = LOWER(:filter)
            )
            AND (
                :search IS NULL OR :search = ''
                OR LOWER(n.title) LIKE LOWER(CONCAT('%', :search, '%'))
                OR LOWER(n.message) LIKE LOWER(CONCAT('%', :search, '%'))
            )
            """
    )
    Page<Notification> findNotifications(
            @Param("userId") Integer userId,
            @Param("filter") String filter,
            @Param("search") String search,
            Pageable pageable
    );
}
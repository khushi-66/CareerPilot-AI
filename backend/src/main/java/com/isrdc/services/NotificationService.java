package com.isrdc.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.isrdc.dtos.NotificationDto;
import com.isrdc.dtos.UserDto;
import com.isrdc.entities.Notification;
import com.isrdc.entities.User;
import com.isrdc.repos.NotificationRepo;
import com.isrdc.repos.UserRepo;

@Service

public class NotificationService {

	@Autowired
	private NotificationRepo repo;
	@Autowired
	private UserRepo userRepo;
	
	public Page<NotificationDto> fetchNotifications(
        Integer userId,
        String filter,
        String search,
        Pageable pageable) {

    Page<Notification> notifications =
            repo.findNotifications(userId, filter, search, pageable);

    return notifications.map(notification -> {
        NotificationDto dto = new NotificationDto();

        BeanUtils.copyProperties(notification, dto);

        return dto;
    });
}
	
	public void createNotification(Integer id,String title,String msg) {
		Optional<User> u=   userRepo.findById(id);
		User user=u.get();
		Notification notification=new Notification();
		notification.setIsRead("no");
		notification.setTitle(title);
		notification.setMessage(msg);
		notification.setUser(user);
		notification.setTime(LocalDateTime.now());
		repo.save(notification);
	}
	
	public void createAdminNotification(String title,String msg) {
		
		          List<User>admins =userRepo.findByRole_RoleId(2);
		          for(User admin:admins) {
		        	  Notification notification = new Notification();

		              notification.setIsRead("no");
		              notification.setTitle(title);
		              notification.setMessage(msg);
		              notification.setUser(admin);
		              notification.setTime(LocalDateTime.now());

		              repo.save(notification);
		          }
	}
	
	public long unReadAdminNotificationCount(Integer adminId,String unRead) {
		long count=repo.countByUser_UserIdAndIsRead(adminId, unRead);
		return count;
	}
	
	public long unReadNotificationCount(Integer userId,String unRead) {
		long count=repo.countByUser_UserIdAndIsRead(userId, unRead);
		
		return count;
	}

	
	public void markAllNotificationsAsRead(Integer userId) {

	    List<Notification> notifications =
	        repo.findByUser_UserIdAndIsRead(userId, "no");

	    for (Notification notification : notifications) {
	        notification.setIsRead("yes");
	    }

	    repo.saveAll(notifications);
	}
	
	public void markAsRead(Integer notificationId) {

		Notification notification=repo.findByNotificationId(notificationId).get();
        notification.setIsRead("yes");
	    repo.save(notification);
	}
	
	public boolean deleteNotification(Integer notificationId, Integer userId) {

	    Optional<Notification> optional =
	            repo.findByNotificationId(notificationId);

	    if (optional.isEmpty()) {
	        return false;
	    }

	    Notification notification = optional.get();

	    if (!notification.getUser().getUserId().equals(userId)) {
	        return false;
	    }

	    repo.delete(notification);

	    return true;
	}
	
	public void markAsUnRead(Integer notificationId) {

		Notification notification=repo.findByNotificationId(notificationId).get();
        notification.setIsRead("no");
	    repo.save(notification);
	}
}

package com.isrdc.services;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.isrdc.dtos.ActivityLogDto;
import com.isrdc.entities.ActivityLog;
import com.isrdc.entities.User;
import com.isrdc.repos.ActivityLogRepo;
import com.isrdc.repos.UserRepo;

@Service
public class ActivityService {

	@Autowired
	private ActivityLogRepo repo;
	@Autowired
	private UserRepo userRepo;
	
	
	

	public Page<ActivityLogDto> findAllActivitesByUser(
	        Integer id,
	        String action,
	        String search,
	        Pageable pageable) {

	    Page<ActivityLog> activities =
	            repo.findActivities(id, action, search, pageable);

	    return activities.map(activity -> {
	        ActivityLogDto dto = new ActivityLogDto();
	        BeanUtils.copyProperties(activity, dto);
	        return dto;
	    });
	}
	
	public void createActivity(Integer id,String description,String action) {
		User user=userRepo.findById(id).get();
		ActivityLog activity=new ActivityLog();
		activity.setAction(action);
		activity.setDescription(description);
		activity.setTime(LocalDateTime.now());
		activity.setUser(user);
		repo.save(activity);
	}

}

package com.isrdc.rests;

import java.util.ArrayList;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.isrdc.dtos.ActivityLogDto;
import com.isrdc.services.ActivityService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class ActivityRestController {

	@Autowired
	private ActivityService serv;
	
	@GetMapping("/activities/{userId}")
public ResponseEntity<?> getActivities(
        @PathVariable Integer userId,

        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "5") int size,

        @RequestParam(required = false) String action,
        @RequestParam(required = false) String search,

        @RequestParam(defaultValue = "time") String sortBy,
        @RequestParam(defaultValue = "desc") String direction) {

    System.out.println("activities api accessed...");

    Sort sort = direction.equalsIgnoreCase("asc")
            ? Sort.by(sortBy).ascending()
            : Sort.by(sortBy).descending();

    Pageable pageable = PageRequest.of(page, size, sort);

    Page<ActivityLogDto> activities =
            serv.findAllActivitesByUser(userId, action, search, pageable);

    return ResponseEntity.ok(Map.of(
            "status", "successfull",
            "activities", activities.getContent(),
            "currentPage", activities.getNumber(),
            "totalPages", activities.getTotalPages(),
            "totalElements", activities.getTotalElements(),
            "pageSize", activities.getSize(),
            "hasNext", activities.hasNext(),
            "hasPrevious", activities.hasPrevious()
    ));
}
}
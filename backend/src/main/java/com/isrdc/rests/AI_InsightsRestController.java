package com.isrdc.rests;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.isrdc.dtos.AIStatsDto;
import com.isrdc.dtos.MonthlyAIStatsDto;
import com.isrdc.services.AIInsightsService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class AI_InsightsRestController {
@Autowired
private AIInsightsService aiServ;

@GetMapping("/ai-stats")
public ResponseEntity<?>getAIAnalyticsData(){
	
	AIStatsDto resp=aiServ.getAIAnalytics();
	System.out.println(resp.getSuccessRate());
	return ResponseEntity.ok(Map.of(
			"status","successfull",
			"message","fetched successfully",
			"aiAnalytics",resp
			));
}

@GetMapping("/monthly-ai-stats")
public ResponseEntity<?>getMonthlyAIAnalyticsData(){
	
	List<MonthlyAIStatsDto>resp= aiServ.getMonthlyAIAnalytics();
	
	return ResponseEntity.ok(Map.of(
			"status","successfull",
			"message","fetched monthly generation successfully",
			"monthlyAIAnalytics",resp
			));
}

	@GetMapping("/get-ai-insights/{profileId}")
	public ResponseEntity<?>fetchAIInsights(@PathVariable("profileId") Integer profileId){
		
	return	ResponseEntity.ok(Map.of(
			 "status","success",
			 "message","fetched ai response successfully",
			 "aiResponse",aiServ.fetchAIInsights(profileId)
			));
	}

}

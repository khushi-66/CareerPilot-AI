package com.isrdc.repos;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.isrdc.entities.AI_Insights;

public interface AI_InsightsRepo extends JpaRepository<AI_Insights, Integer> {
	   Optional<AI_Insights>
	    findFirstByUserProfile_ProfileIdAndInsightsStatusIgnoreCaseOrderByCreatedAtDesc(
	            Integer profileId,
	            String insightsStatus
	    );

	    // Fetch complete AI generation history
	    List<AI_Insights> 
	    findByUserProfile_ProfileIdOrderByCreatedAtDesc(Integer profileId);

	    // Count successful and failed AI generations
	    long countByInsightsStatusIgnoreCase(String insightsStatus);
	    
	    @Query(value = """
	    	    SELECT
	    	        MONTH(created_at) AS month,

	    	        SUM(CASE
	    	            WHEN LOWER(insights_status) = 'generated'
	    	            THEN 1 ELSE 0
	    	        END) AS successGenerations,

	    	        SUM(CASE
	    	            WHEN LOWER(insights_status) = 'failed'
	    	            THEN 1 ELSE 0
	    	        END) AS failedGenerations

	    	    FROM ai_insights

	    	    WHERE created_at IS NOT NULL

	    	    GROUP BY MONTH(created_at)

	    	    ORDER BY MONTH(created_at)
	    	    """, nativeQuery = true)
	    	List<Object[]> getMonthlyGenerationStats();
}

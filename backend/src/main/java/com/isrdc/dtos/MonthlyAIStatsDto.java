package com.isrdc.dtos;

public class MonthlyAIStatsDto {

	private Integer month;
    private Long totalGenerations;
    private Long successGenerations;
    private Long failedGenerations;
    private Double successRate;
    
	public Integer getMonth() {
		return month;
	}
	public void setMonth(Integer month) {
		this.month = month;
	}
	public Long getTotalGenerations() {
		return totalGenerations;
	}
	public void setTotalGenerations(Long totalGenerations) {
		this.totalGenerations = totalGenerations;
	}
	public Long getSuccessGenerations() {
		return successGenerations;
	}
	public void setSuccessGenerations(Long successGenerations) {
		this.successGenerations = successGenerations;
	}
	public Long getFailedGenerations() {
		return failedGenerations;
	}
	public void setFailedGenerations(Long failedGenerations) {
		this.failedGenerations = failedGenerations;
	}
	public Double getSuccessRate() {
		return successRate;
	}
	public void setSuccessRate(Double successRate) {
		this.successRate = successRate;
	}
    
    

}

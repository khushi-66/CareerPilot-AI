package com.isrdc.dtos;

public class AIStatsDto {

	private Long totalGenerations;
	private Long failedGenerations;
	private Long successGenerations;
	private Double successRate;
	
	public Long getTotalGenerations() {
		return totalGenerations;
	}
	public void setTotalGenerations(Long totalGenerations) {
		this.totalGenerations = totalGenerations;
	}
	public Long getFailedGenerations() {
		return failedGenerations;
	}
	public void setFailedGenerations(Long failedGenerations) {
		this.failedGenerations = failedGenerations;
	}
	public Long getSuccessGenerations() {
		return successGenerations;
	}
	public void setSuccessGenerations(Long successGenerations) {
		this.successGenerations = successGenerations;
	}
	public Double getSuccessRate() {
		return successRate;
	}
	public void setSuccessRate(Double successRate) {
		this.successRate = successRate;
	}
	
	
	

}

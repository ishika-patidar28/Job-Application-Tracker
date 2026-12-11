package com.example.job_application_tracker.dto;

public class DashboardResponse {

    private long totalApplications;
    private long appliedCount;
    private long selectedCount;
    private long interviewCount;
    private long rejectedCount;

    public DashboardResponse(
            long totalApplications,
     long appliedCount,
     long selectedCount,
     long interviewCount,
     long rejectedCount
    ){
        this.totalApplications = totalApplications;
        this.appliedCount = appliedCount;
        this.selectedCount = selectedCount;
        this.interviewCount = interviewCount;
        this.rejectedCount = rejectedCount;

    }

    public long getAppliedCount() {
        return appliedCount;
    }

    public long getTotalApplications() {
        return totalApplications;
    }

    public long getSelectedCount() {
        return selectedCount;
    }

    public long getRejectedCount() {
        return rejectedCount;
    }

    public long getInterviewCount() {
        return interviewCount;
    }
}

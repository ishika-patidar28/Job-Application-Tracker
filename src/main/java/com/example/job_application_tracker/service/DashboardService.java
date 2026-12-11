package com.example.job_application_tracker.service;

import com.example.job_application_tracker.dto.DashboardResponse;
import com.example.job_application_tracker.repository.JobApplicationRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final JobApplicationRepository repository;

    public DashboardService(JobApplicationRepository repository){
        this.repository=repository;
    }

    public DashboardResponse getDashboardData(String email) {

        long total = repository.countByOwner_Email(email);

        long applied = repository.countByStatusAndOwner_Email("APPLIED", email);
        long selected = repository.countByStatusAndOwner_Email("SELECTED", email);
        long interview = repository.countByStatusAndOwner_Email("INTERVIEW", email);
        long rejected = repository.countByStatusAndOwner_Email("REJECTED", email);


        return new DashboardResponse(
                total,
                applied,
                selected,
                interview,
                rejected

        );

    }
}

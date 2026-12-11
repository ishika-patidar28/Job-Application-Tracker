package com.example.job_application_tracker.service;

import com.example.job_application_tracker.dto.DashboardResponse;
import com.example.job_application_tracker.repository.JobApplicationRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DashboardServiceTest {

    @Mock
    private JobApplicationRepository repository;

    @InjectMocks
    private DashboardService service;

    @Test
    void returnsCountsForAuthenticatedUserOnly() {
        String email = "person@example.com";
        when(repository.countByOwner_Email(email)).thenReturn(7L);
        when(repository.countByStatusAndOwner_Email("APPLIED", email)).thenReturn(3L);
        when(repository.countByStatusAndOwner_Email("SELECTED", email)).thenReturn(1L);
        when(repository.countByStatusAndOwner_Email("INTERVIEW", email)).thenReturn(2L);
        when(repository.countByStatusAndOwner_Email("REJECTED", email)).thenReturn(1L);

        DashboardResponse result = service.getDashboardData(email);

        assertEquals(7L, result.getTotalApplications());
        assertEquals(3L, result.getAppliedCount());
        assertEquals(1L, result.getSelectedCount());
        assertEquals(2L, result.getInterviewCount());
        assertEquals(1L, result.getRejectedCount());
        verify(repository).countByOwner_Email(email);
        verify(repository).countByStatusAndOwner_Email("APPLIED", email);
        verify(repository).countByStatusAndOwner_Email("SELECTED", email);
        verify(repository).countByStatusAndOwner_Email("INTERVIEW", email);
        verify(repository).countByStatusAndOwner_Email("REJECTED", email);
    }
}

package com.kafka.admindashboard.metrics;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/metrics")
public class MetricsController {

    private final MetricsStreamService metricsStreamService;

    public MetricsController(MetricsStreamService metricsStreamService) {
        this.metricsStreamService = metricsStreamService;
    }

    @GetMapping("/live")
    public ResponseEntity<Map<String, Long>> getLiveMetrics() {
        return ResponseEntity.ok(metricsStreamService.getMetrics());
    }
}

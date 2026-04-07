package com.kafka.admindashboard.events;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventProducerService eventProducerService;

    public EventController(EventProducerService eventProducerService) {
        this.eventProducerService = eventProducerService;
    }

    @PostMapping("/simulate")
    public ResponseEntity<Void> simulateEvent(@RequestBody Map<String, String> request) {
        String status = request.getOrDefault("status", "SUCCESS"); // SUCCESS or FAILURE
        eventProducerService.simulateEvent(status);
        return ResponseEntity.ok().build();
    }
}

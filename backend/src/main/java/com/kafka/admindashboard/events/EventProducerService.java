package com.kafka.admindashboard.events;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class EventProducerService {

    private final KafkaTemplate<String, String> kafkaTemplate;
    private static final String TOPIC = "events";

    public EventProducerService(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void simulateEvent(String status) {
        String key = UUID.randomUUID().toString();
        // payload can simply be the status in JSON or raw string
        // We'll use JSON formatted string
        String payload = String.format("{\"id\":\"%s\", \"status\":\"%s\"}", key, status);
        kafkaTemplate.send(TOPIC, key, payload);
    }
}

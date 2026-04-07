package com.kafka.admindashboard.events;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.DltHandler;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.annotation.RetryableTopic;
import org.springframework.kafka.retrytopic.DltStrategy;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.stereotype.Service;

@Service
public class EventConsumerService {

    private static final Logger logger = LoggerFactory.getLogger(EventConsumerService.class);

    @RetryableTopic(
            attempts = "3",
            kafkaTemplate = "kafkaTemplate",
            dltStrategy = DltStrategy.FAIL_ON_ERROR
    )
    @KafkaListener(topics = "events", groupId = "events-group")
    public void consumeEvent(String payload) {
        logger.info("Received event: {}", payload);
        
        // Simulate processing failure based on payload status to trigger retries and DLQ
        if (payload.contains("\"status\":\"FAILURE\"")) {
            logger.error("Processing failed for event: {}", payload);
            throw new RuntimeException("Simulated processing failure for event");
        }
        
        logger.info("Successfully processed event: {}", payload);
    }

    @DltHandler
    public void handleDltEvent(String payload, @Header(KafkaHeaders.RECEIVED_TOPIC) String topic) {
        logger.warn("Event moved to DLQ (topic: {}): {}", topic, payload);
    }
}

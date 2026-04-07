package com.kafka.admindashboard.admin;

import org.apache.kafka.clients.admin.ConsumerGroupListing;
import org.apache.kafka.clients.admin.TopicDescription;
import org.apache.kafka.common.TopicPartition;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final KafkaAdminService kafkaAdminService;

    public AdminController(KafkaAdminService kafkaAdminService) {
        this.kafkaAdminService = kafkaAdminService;
    }

    @GetMapping("/topics")
    public ResponseEntity<Set<String>> listTopics() {
        try {
            return ResponseEntity.ok(kafkaAdminService.listTopics());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/topics/{name}")
    public ResponseEntity<Map<String, Object>> describeTopic(@PathVariable String name) {
        try {
            TopicDescription desc = kafkaAdminService.describeTopic(name);
            Map<String, Object> result = new HashMap<>();
            result.put("name", desc.name());
            result.put("internal", desc.isInternal());
            result.put("partitions", desc.partitions().size());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/topics")
    public ResponseEntity<Void> createTopic(@RequestBody Map<String, Object> request) {
        String name = (String) request.get("name");
        int partitions = request.containsKey("partitions") ? (Integer) request.get("partitions") : 1;
        short repFactor = request.containsKey("replicationFactor") ? ((Integer) request.get("replicationFactor")).shortValue() : 1;
        
        kafkaAdminService.createTopic(name, partitions, repFactor);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/topics/{name}")
    public ResponseEntity<Void> deleteTopic(@PathVariable String name) {
        kafkaAdminService.deleteTopic(name);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/consumer-groups")
    public ResponseEntity<List<String>> listConsumerGroups() {
        try {
            List<String> groups = kafkaAdminService.listConsumerGroups().stream()
                    .map(ConsumerGroupListing::groupId)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(groups);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/consumer-groups/{groupId}/lag")
    public ResponseEntity<Map<String, Long>> getConsumerLag(@PathVariable String groupId) {
        try {
            Map<TopicPartition, Long> lag = kafkaAdminService.getConsumerLag(groupId);
            Map<String, Long> response = new HashMap<>();
            lag.forEach((tp, l) -> response.put(tp.topic() + "-" + tp.partition(), l));
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}

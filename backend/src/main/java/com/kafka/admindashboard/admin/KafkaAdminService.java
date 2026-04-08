package com.kafka.admindashboard.admin;

import org.apache.kafka.clients.admin.*;
import org.apache.kafka.clients.consumer.OffsetAndMetadata;
import org.apache.kafka.common.TopicPartition;
import org.springframework.kafka.core.KafkaAdmin;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ExecutionException;

@Service
public class KafkaAdminService {

    private final AdminClient adminClient;

    public KafkaAdminService(KafkaAdmin kafkaAdmin) {
        this.adminClient = AdminClient.create(kafkaAdmin.getConfigurationProperties());
    }

    public Set<String> listTopics() throws ExecutionException, InterruptedException {
        return adminClient.listTopics().names().get();
    }

    public TopicDescription describeTopic(String topicName) throws ExecutionException, InterruptedException {
        return adminClient.describeTopics(Collections.singletonList(topicName)).values().get(topicName).get();
    }

    public void createTopic(String topicName, int partitions, short replicationFactor) {
        NewTopic newTopic = new NewTopic(topicName, partitions, replicationFactor);
        adminClient.createTopics(Collections.singletonList(newTopic));
    }

    public void deleteTopic(String topicName) {
        adminClient.deleteTopics(Collections.singletonList(topicName));
    }

    public List<ConsumerGroupListing> listConsumerGroups() throws ExecutionException, InterruptedException {
        return new ArrayList<>(adminClient.listConsumerGroups().all().get());
    }

    public Map<TopicPartition, Long> getConsumerLag(String groupId) throws ExecutionException, InterruptedException {
        Map<TopicPartition, OffsetAndMetadata> consumerOffsets = adminClient.listConsumerGroupOffsets(groupId)
                .partitionsToOffsetAndMetadata().get();

        Set<TopicPartition> partitions = consumerOffsets.keySet();
        
        // Find log end offsets
        Map<TopicPartition, OffsetSpec> requestLatestOffsets = new HashMap<>();
        for (TopicPartition tp : partitions) {
             requestLatestOffsets.put(tp, OffsetSpec.latest());
        }
        
        Map<TopicPartition, ListOffsetsResult.ListOffsetsResultInfo> endOffsets = adminClient.listOffsets(requestLatestOffsets).all().get();
        
        Map<TopicPartition, Long> lagMap = new HashMap<>();
        for (TopicPartition tp : partitions) {
            long endOffset = endOffsets.get(tp).offset();
            long consumerOffset = consumerOffsets.get(tp).offset();
            lagMap.put(tp, Math.max(0, endOffset - consumerOffset));
        }
        
        return lagMap;
    }
}

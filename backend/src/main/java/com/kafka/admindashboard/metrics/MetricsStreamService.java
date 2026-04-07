package com.kafka.admindashboard.metrics;

import org.apache.kafka.common.serialization.Serdes;
import org.apache.kafka.streams.KafkaStreams;
import org.apache.kafka.streams.StoreQueryParameters;
import org.apache.kafka.streams.StreamsBuilder;
import org.apache.kafka.streams.kstream.Consumed;
import org.apache.kafka.streams.kstream.KStream;
import org.apache.kafka.streams.kstream.Materialized;
import org.apache.kafka.streams.state.QueryableStoreTypes;
import org.apache.kafka.streams.state.ReadOnlyKeyValueStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.config.StreamsBuilderFactoryBean;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class MetricsStreamService {

    private final StreamsBuilderFactoryBean factoryBean;

    public MetricsStreamService(StreamsBuilderFactoryBean factoryBean) {
        this.factoryBean = factoryBean;
    }

    @Autowired
    public void buildPipeline(StreamsBuilder streamsBuilder) {
        KStream<String, String> messageStream = streamsBuilder.stream("events", Consumed.with(Serdes.String(), Serdes.String()));

        messageStream
                .mapValues(value -> extractStatus(value))
                .groupBy((key, status) -> status)
                .count(Materialized.as("status-counts"));
    }

    private String extractStatus(String json) {
        if (json != null && json.contains("\"status\":\"SUCCESS\"")) return "SUCCESS";
        if (json != null && json.contains("\"status\":\"FAILURE\"")) return "FAILURE";
        return "UNKNOWN";
    }

    public Map<String, Long> getMetrics() {
        Map<String, Long> metrics = new HashMap<>();
        metrics.put("SUCCESS", 0L);
        metrics.put("FAILURE", 0L);
        metrics.put("TOTAL", 0L);
        metrics.put("IN_PROGRESS", 0L);
        
        try {
            KafkaStreams kafkaStreams = factoryBean.getKafkaStreams();
            if (kafkaStreams != null && kafkaStreams.state() == KafkaStreams.State.RUNNING) {
                ReadOnlyKeyValueStore<String, Long> store = kafkaStreams.store(
                        StoreQueryParameters.fromNameAndType("status-counts", QueryableStoreTypes.keyValueStore()));

                Long success = store.get("SUCCESS");
                Long failure = store.get("FAILURE");
                
                metrics.put("SUCCESS", success != null ? success : 0L);
                metrics.put("FAILURE", failure != null ? failure : 0L);
                metrics.put("TOTAL", metrics.get("SUCCESS") + metrics.get("FAILURE"));
            }
        } catch (Exception e) {
            // Store might not be ready yet
        }
        return metrics;
    }
}

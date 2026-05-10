package com.roots.platform.service;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;

@Configuration
@RequiredArgsConstructor
public class SeedingRunner implements CommandLineRunner {

    private final DataSeedingService dataSeedingService;

    @Override
    public void run(String... args) throws Exception {
        dataSeedingService.seedPilotData();
    }
}

package com.roots.platform.repository;

import com.roots.platform.entity.SupportLedger;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface SupportLedgerRepository extends JpaRepository<SupportLedger, UUID> {
    List<SupportLedger> findByFarmerId(UUID farmerId);
}

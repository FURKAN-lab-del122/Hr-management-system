package com.furkancetin.kafein;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@EntityScan(basePackages = "com.furkancetin.entities")
@EnableJpaRepositories(basePackages = "com.furkancetin.Repository")
@SpringBootApplication(scanBasePackages = "com.furkancetin")
public class KafeinApplication {
        
	public static void main(String[] args) {
		SpringApplication.run(KafeinApplication.class, args);
	}

}
// burda da tekrardan cors sorunu çıktığında yazmıştım ancak sonrasında WebConfig.java olarak 
// package + class oluşturunca burayı silmedim, silmem durumunda sorun çıkartır diye düşündüm.
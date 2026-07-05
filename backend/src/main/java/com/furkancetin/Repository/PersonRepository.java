package com.furkancetin.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.furkancetin.entities.Person;

public interface PersonRepository extends JpaRepository<Person, Long> {

	List<Person> findByNameContainingIgnoreCase(String name);

	
}

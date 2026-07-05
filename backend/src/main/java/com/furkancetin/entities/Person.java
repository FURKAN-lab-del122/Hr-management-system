package com.furkancetin.entities;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@Table(name = "persons")
@NoArgsConstructor
@AllArgsConstructor
public class Person {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	private String name;
	private String surname;
	private String phone;
	private String email;
	private String district;
	private String identificationNumber;
	
	@Column(nullable = false) // bunu sonradan eklediğim için (15 gün) hakkını database de yeni kolon açmam hem burdan,
	private Integer leaveDaysRemaining = 15; // hem de database den manuel olarak elimle açmam gerekti!!
	
	
	
	
}

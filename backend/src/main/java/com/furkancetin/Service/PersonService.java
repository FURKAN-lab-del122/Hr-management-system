package com.furkancetin.Service;

import java.util.List;
import java.util.Optional;


import org.springframework.stereotype.Service;

import com.furkancetin.Repository.PersonRepository;
import com.furkancetin.entities.Person;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PersonService {
    
    private final PersonRepository personRepository;
    
    
    public Person savePerson(Person person) {
        
        if (person.getLeaveDaysRemaining() == null) {
            person.setLeaveDaysRemaining(15);
        }
        return personRepository.save(person);
    }
    
    public List<Person> getAllPersons(){
        return personRepository.findAll();
    }
    
    public boolean useLeaveDays(Long id, int usedDays) {
        Optional<Person> personOpt = personRepository.findById(id);
        
        if (personOpt.isPresent()) {
            Person person = personOpt.get();
            int remaining = person.getLeaveDaysRemaining();
            
            if (remaining >= usedDays) {
                person.setLeaveDaysRemaining(remaining - usedDays);
                personRepository.save(person); // Var olan kişiyi günceller!
                return true;
            }
        }
        return false;
    }
    
    public Optional<Person> getPersonById(Long id) {
        return personRepository.findById(id);
    }
    
    public boolean deletePersonById(Long id) {
    	if(!personRepository.existsById(id)) { // deletePersonById yi buraya eklemem gerekti controllerdan sebeple!
    		return false;	
    	}
    	personRepository.deleteById(id);
    	return true;
    }
    
    public List<Person> searchPersonsByName(String name){
    	return personRepository.findByNameContainingIgnoreCase(name);
    }
    
}

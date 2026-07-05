package com.furkancetin.Controller;

import java.util.List;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.furkancetin.Service.PersonService;
import com.furkancetin.entities.Person;
import com.furkancetin.DTO.IzinKullanRequest;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/persons")
@RequiredArgsConstructor
public class PersonController {
    
    private final PersonService personService;
    
    
    
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Person savePerson(@RequestBody Person person){
        return personService.savePerson(person);
    }
    
    
    
    @GetMapping
    public ResponseEntity<List<Person>> getAllPersons(){
        List<Person> persons = personService.getAllPersons();
        return ResponseEntity.ok(persons);
    }
    
    
    
    @PutMapping("/{id}/izin-kullan")
    public ResponseEntity<String> useLeave(@PathVariable Long id, @RequestBody IzinKullanRequest request) {
        
        Optional<Person> optionalPerson = personService.getPersonById(id);
        if (optionalPerson.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Kişi bulunamadı");
        }
        boolean isSuccess = personService.useLeaveDays(id, request.getUsedDays());
        
        if (!isSuccess) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Yetersiz izin günü");
        }

        Person updatedPerson = personService.getPersonById(id).get();
        return ResponseEntity.ok("Kalan izin gününüz: " + updatedPerson.getLeaveDaysRemaining());
    }
    
    
    
    @DeleteMapping("/{id}") 
    public ResponseEntity<String> deletePerson(@PathVariable Long id){
        boolean isDeleted = personService.deletePersonById(id);
        if(!isDeleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Çalışan maalesef bulunulamadı!!");
        }
        return ResponseEntity.ok("Kişi Silindi!! Tebrikler!");
    }
    
    
    
    @GetMapping("/search")
    public ResponseEntity<List<Person>> searchPersons(@RequestParam String name){
        List<Person> persons = personService.searchPersonsByName(name);
        return ResponseEntity.ok(persons);
    }
}
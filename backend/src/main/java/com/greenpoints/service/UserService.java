package com.greenpoints.service;

import com.greenpoints.model.User;
import com.greenpoints.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    // Constructor injection
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get all users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Save new user
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // Update points for a user
    public User updatePoints(Long id, int points) {
        Optional<User> optionalUser = userRepository.findById(id);
        if(optionalUser.isPresent()) {
            User user = optionalUser.get();
            user.setPoints(user.getPoints() + points);
            return userRepository.save(user);
        }
        return null;
    }

    // Find user by email
    public User findByEmail(String email) {
        return userRepository.findByEmail(email);
    }
}

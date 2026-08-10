package com.library.backend.service;

import com.library.backend.dto.LoginRequest;
import com.library.backend.dto.LoginResponse;
import com.library.backend.entity.User;
import com.library.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public LoginResponse login(LoginRequest request) {

        Optional<User> user = userRepository.findByUsername(request.getUsername());

        if (user.isEmpty()) {
            return new LoginResponse(false, null, null);
        }

        if (!user.get().getPassword().equals(request.getPassword())) {
            return new LoginResponse(false, null, null);
        }

        return new LoginResponse(
                true,
                user.get().getUsername(),
                user.get().getRole()
        );

    }
    public User signup(User user) {

        if(userRepository.findByUsername(user.getUsername()).isPresent()) {
            throw new RuntimeException("이미 존재하는 아이디입니다.");
        }
        user.setRole("USER");

        return userRepository.save(user);
    }
}
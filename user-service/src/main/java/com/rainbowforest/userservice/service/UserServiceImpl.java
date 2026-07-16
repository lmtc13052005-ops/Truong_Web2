package com.rainbowforest.userservice.service;

import com.rainbowforest.userservice.entity.User;
import com.rainbowforest.userservice.entity.UserRole;
import com.rainbowforest.userservice.repository.UserRepository;
import com.rainbowforest.userservice.repository.UserRoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserRoleRepository userRoleRepository;

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {
        return userRepository.getOne(id);
    }

    @Override
    public User getUserByName(String userName) {
        return userRepository.findByUserName(userName);
    }

    @Override
    public User saveUser(User user) {
        user.setActive(1);
        if (user.getRole() == null || user.getRole().getRoleName() == null) {
            UserRole role = userRoleRepository.findUserRoleByRoleName("ROLE_USER");
            if (role == null) {
                role = new UserRole();
                role.setRoleName("ROLE_USER");
                role = userRoleRepository.save(role);
            }
            user.setRole(role);
        } else {
            // Nếu có truyền roleName từ FE (vd: ADMIN), tìm role đó
            UserRole role = userRoleRepository.findUserRoleByRoleName(user.getRole().getRoleName());
            if (role == null) {
                role = new UserRole();
                role.setRoleName(user.getRole().getRoleName());
                role = userRoleRepository.save(role);
            }
            user.setRole(role);
        }
        return userRepository.save(user);
    }

    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    @Override
    public User updateUser(Long id, User userDetails) {
        User existingUser = userRepository.getOne(id);
        if (existingUser != null) {
            existingUser.setUserName(userDetails.getUserName());
            if (userDetails.getUserPassword() != null && !userDetails.getUserPassword().isEmpty()) {
                existingUser.setUserPassword(userDetails.getUserPassword());
            }
            if (userDetails.getRole() != null && userDetails.getRole().getRoleName() != null) {
                UserRole role = userRoleRepository.findUserRoleByRoleName(userDetails.getRole().getRoleName());
                if (role == null) {
                    role = new UserRole();
                    role.setRoleName(userDetails.getRole().getRoleName());
                    role = userRoleRepository.save(role);
                }
                existingUser.setRole(role);
            }
            if (existingUser.getUserDetails() != null && userDetails.getUserDetails() != null) {
                existingUser.getUserDetails().setFirstName(userDetails.getUserDetails().getFirstName());
                existingUser.getUserDetails().setLastName(userDetails.getUserDetails().getLastName());
                existingUser.getUserDetails().setEmail(userDetails.getUserDetails().getEmail());
                existingUser.getUserDetails().setPhoneNumber(userDetails.getUserDetails().getPhoneNumber());
                if (userDetails.getUserDetails().getAvatarBase64() != null) {
                    existingUser.getUserDetails().setAvatarBase64(userDetails.getUserDetails().getAvatarBase64());
                }
                existingUser.getUserDetails().setStreet(userDetails.getUserDetails().getStreet());
                existingUser.getUserDetails().setStreetNumber(userDetails.getUserDetails().getStreetNumber());
                existingUser.getUserDetails().setZipCode(userDetails.getUserDetails().getZipCode());
                existingUser.getUserDetails().setLocality(userDetails.getUserDetails().getLocality());
                existingUser.getUserDetails().setCountry(userDetails.getUserDetails().getCountry());
            } else if (existingUser.getUserDetails() == null && userDetails.getUserDetails() != null) {
                existingUser.setUserDetails(userDetails.getUserDetails());
            }
            return userRepository.save(existingUser);
        }
        return null;
    }
}

package com.isrdc.services;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.isrdc.dtos.RoleDto;
import com.isrdc.entities.Role;
import com.isrdc.entities.User;
import com.isrdc.repos.RoleRepo;
import com.isrdc.repos.UserRepo;

import jakarta.transaction.Transactional;

@Service
public class RoleService {
@Autowired
private RoleRepo roleRepo;

	@Autowired
	private UserRepo repo;
	
	public  RoleDto getRoleByUserId(Integer id) {
		User user = repo.findById(id)
		        .orElseThrow(() -> new RuntimeException("User not found with ID: " + id));

		Role role = user.getRole();

		if (role == null) {
		    throw new RuntimeException("Role not assigned to user with ID: " + id);
		}
		RoleDto dto=new RoleDto();
		BeanUtils.copyProperties(role, dto);
		return dto;
	}
	
	public List<RoleDto>getAllRoles(){
		ArrayList<RoleDto>roledto=new ArrayList<>();
		List<Role>roles=roleRepo.findAll();
		for(Role role:roles) {
			RoleDto dto=new RoleDto();
			BeanUtils.copyProperties(role, dto);
			roledto.add(dto);
		}
		return roledto;
	}
	
	@Transactional
	public Boolean deleteRole(Integer roleId) {
		Boolean flag=true;
		Role role=roleRepo.findByRoleId(roleId);
		  if (!roleRepo.existsById(roleId)) {
		        throw new RuntimeException("Role not found.");
		    }
		  if (role.getName().equalsIgnoreCase("USER")
		            || role.getName().equalsIgnoreCase("ADMIN")
		            || role.getName().equalsIgnoreCase("MANAGER")) {

		        throw new RuntimeException(
		                "Default system roles cannot be deleted."
		        );
		    }
		  
		if( repo.existsByRole_RoleId(roleId)) {
			flag=false; 
			 throw new RuntimeException(
			            "Cannot delete this role because users are assigned to it."
			        );	
		}
		
		roleRepo.deleteByRoleId(roleId);
		return flag;
	}
	
	public void saveRole(RoleDto dto) {

    if (dto == null || dto.getName() == null
            || dto.getName().trim().isEmpty()) {
        throw new RuntimeException("Role name cannot be empty.");
    }

    if (dto.getPermissions() == null
            || dto.getPermissions().trim().isEmpty()) {
        throw new RuntimeException("Permissions cannot be empty.");
    }

    String roleName = dto.getName().trim().toUpperCase();
    String permissions = dto.getPermissions().trim();

    if (roleRepo.findByName(roleName) != null) {
        throw new RuntimeException("Role already exists.");
    }

    Role role = new Role();
    role.setName(roleName);
    role.setPermissions(permissions);

    roleRepo.save(role);
}
}

package com.isrdc.rests;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.isrdc.dtos.RoleDto;
import com.isrdc.services.RoleService;

import jakarta.validation.Valid;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class RoleRestController {

	@Autowired
	private RoleService roleServ;
	
	@GetMapping("/all-roles")
	public ResponseEntity<?> getAllRoles() {

	    List<RoleDto> roles = roleServ.getAllRoles();

	    return ResponseEntity.ok(Map.of(
	        "status", "success",
	        "roles", roles
	    ));
	}
	
	@PostMapping("/save-role")
	public ResponseEntity<?> saveRole(@Valid @RequestBody RoleDto dto) {

	    roleServ.saveRole(dto);

	    return ResponseEntity.ok(Map.of(
	        "status", "success",
	        "message", "Role saved successfully"
	    ));
	}
	
	@DeleteMapping("/delete-role/{roleId}")
	public ResponseEntity<?> deleteRole(  @PathVariable("roleId") Integer roleId) {

	    roleServ.deleteRole(roleId);

	    return ResponseEntity.ok(Map.of(
	        "status", "success",
	        "message", "Role deleted successfully"
	    ));
	}
	
	
	
	
	

}

package com.event.assistant.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.event.assistant.entity.EmailRequest;
import com.event.assistant.service.EmailService;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = "*")
public class EmailController {

	@Autowired
	private EmailService service;

	@PostMapping("/generate")
	public ResponseEntity<Map<String, String>> getContent(@RequestBody EmailRequest emailRequest) {
		String emailReply = service.generateEmailReply(emailRequest);
		return ResponseEntity.ok(Map.of("reply", emailReply));
	}
}

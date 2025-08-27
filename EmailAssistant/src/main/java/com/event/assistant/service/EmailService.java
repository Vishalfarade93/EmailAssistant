package com.event.assistant.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.event.assistant.entity.EmailRequest;

@Service
public class EmailService {

	@Value("${gemini.api.url}")
	private String geminiApiUrl;

	@Value("${gemini.api.key}")
	private String geminiApiKey;

	// WebClient in Spring Boot primarily to make HTTP requests in a modern,
	// non-blocking,and reactive way.
	// It is a replacement for RestTemplate and is part of Spring
	// WebFlux.
	// Microservices communicating with each other.

	WebClient webClient = WebClient.create("https://generativelanguage.googleapis.com/v1beta");

	public String generateEmailReply(EmailRequest request) {

//step 1 : create a prompt
		String prompt = createPrompt(request);

//step 2 : craft request

		Map<String, Object> query = Map.of("contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))));

		// make request

		// Make the POST request and get the response body as a Map (or create response
		// classes if desired)

		Map<String, Object> response = webClient.post()
				.uri(uriBuilder -> uriBuilder.path("/models/gemini-2.0-flash:generateContent")
						.queryParam("key", geminiApiKey).build())
				.header("Content-Type", "application/json").bodyValue(query).retrieve().bodyToMono(Map.class).block();

		// get response
		if (response != null && response.containsKey("candidates")) {
			List<Map<String, Object>> candidates = (List<Map<String, Object>>) response.get("candidates");
			if (!candidates.isEmpty()) {
				Map<String, Object> firstCandidate = candidates.get(0);
				Map<String, Object> content = (Map<String, Object>) firstCandidate.get("content");
				List<Map<String, String>> parts = (List<Map<String, String>>) content.get("parts");
				if (!parts.isEmpty()) {
					return parts.get(0).get("text");
				}
			}
		}

		return "No response generated";
	}

	private String createPrompt(EmailRequest request) {
		StringBuilder builder = new StringBuilder();

		// prompt
		builder.append("You are an intelligent and helpful AI assistant specialized in drafting concise, " + ""
				+ "professional, and effective email replies. Your primary goal is to analyze the provided email content,"
				+ " understand its core purpose (e.g., request, question, information, invitation, notification), and generate a relevant, complete,"
				+ "  email response that addresses the sender's apparent intent.")
				.append(" **Original Email Content:**\n").append(request.getEmailContent())
				.append(" \n**My Name (for the signature)(use apppropreate signature heding i.e Best Regards ...):**\n")
				.append("Vishal\n").append("**Generate the complete email reply.**\n")
				.append("**Important Considerations for Generation:**\r\n"
						+ "*   **Infer Intent:** Carefully read the original email to understand what the sender is asking for, informing about, or expecting. \r\n"
						+ "*   **Relevance:** Ensure the reply directly addresses the core points of the original email.And dont expect  from me to fill any kind of information like date ,place and so on in reply .  just generate sent redy reply i dont want to change anything in it .\r\n"
						+ "*   **Clarity & Conciseness:** Be clear and to the point. Avoid unnecessary jargon or lengthy explanations unless the context requires it.\r\n"
						+ "*   ** Dont use the any irrelevant sentence inside reply which feel like this is ai generated email reply ,also dont add any sentence which put me in trouble after sending this reply,if your are not shure about context just handle reply accordingly . "
						+ "*   **Completeness:** A proper salutation, the body of the email, and a professional closing with the provided name.and most important for each time you have to give diffrant output even thought original email as well as tone both are same .  \r\n"
						+ "*   **Grammar & Spelling:** Ensure the reply is grammatically correct and free of typos.\r\n"
						+ "*   **Actionability (if applicable):** If the email implies an action (e.g., scheduling, confirmation), respond appropriately to that action.\n"
						+ "*   ** Avoid :** Most important Please keep it in mind Don't generate subject line. And most Important if you dont see anything as a original email content and see something like recipients so take it as i am composing email so your task is to to dont generate any reply just quote it : 'Hay It seems like you are composing.'.\n")
				.append("Your final output must contain *only* the generated email reply text. Do not include any introductory sentences, "
						+ "conversational preambles, or markdown code blocks (like ```email```).\n")

				.append(request.getEmailContent()).append("\n").append("--- Tone ---\n");

		if (!request.getTone().isEmpty() && request.getTone() != null) {
			builder.append("Please use ").append(request.getTone()).append("Tone .\n");
		} else {
			builder.append("Plese Use a appropreate to as per context of email.");
		}

		return builder.toString();
	}

}

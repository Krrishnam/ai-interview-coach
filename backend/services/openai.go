package services

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
)

func groqAPIKey() string {
	if key := os.Getenv("GROQ_API_KEY"); key != "" {
		return key
	}

	return os.Getenv("OPENAI_API_KEY")
}

func cleanAIText(content string) string {
	content = strings.TrimSpace(content)
	content = strings.TrimPrefix(content, "```json")
	content = strings.TrimPrefix(content, "```")
	content = strings.TrimSuffix(content, "```")
	content = strings.ReplaceAll(content, "\n", " ")
	content = strings.ReplaceAll(content, "**", "")
	content = strings.ReplaceAll(content, "Question:", "")
	return strings.TrimSpace(content)
}

func extractJSONObject(content string) string {
	start := strings.Index(content, "{")
	end := strings.LastIndex(content, "}")
	if start == -1 || end == -1 || end <= start {
		return content
	}

	return content[start : end+1]
}

func extractCompletionContent(result map[string]interface{}) (string, bool) {
	choicesRaw, ok := result["choices"]
	if !ok {
		return "", false
	}

	choices, ok := choicesRaw.([]interface{})
	if !ok || len(choices) == 0 {
		return "", false
	}

	firstChoice, ok := choices[0].(map[string]interface{})
	if !ok {
		return "", false
	}

	messageRaw, ok := firstChoice["message"]
	if !ok {
		return "", false
	}

	message, ok := messageRaw.(map[string]interface{})
	if !ok {
		return "", false
	}

	contentRaw, ok := message["content"]
	if !ok {
		return "", false
	}

	content, ok := contentRaw.(string)
	if !ok {
		return "", false
	}

	return content, true
}

func scoreFromText(content string) int {
	re := regexp.MustCompile(`(?i)score[^0-9]{0,12}([0-9]{1,2})`)
	match := re.FindStringSubmatch(content)
	if len(match) > 1 {
		if parsed, err := strconv.Atoi(match[1]); err == nil {
			if parsed < 0 {
				return 0
			}
			if parsed > 10 {
				return 10
			}
			return parsed
		}
	}

	return 0
}

func AskQuestion(role string) (string, error) {

	prompt := "Act as a technical interviewer for a " + role + " role. Ask ONLY one short interview question. Return only the question text."

	reqBody := map[string]interface{}{
		"model": "llama-3.3-70b-versatile",
		"messages": []map[string]string{
			{"role": "user", "content": prompt},
		},
	}

	jsonBody, _ := json.Marshal(reqBody)

	req, err := http.NewRequest("POST",
		"https://api.groq.com/openai/v1/chat/completions",
		bytes.NewBuffer(jsonBody))
	if err != nil {
		return "", err
	}

	req.Header.Set("Authorization", "Bearer "+groqAPIKey())
	req.Header.Set("Content-Type", "application/json")

	client := &http.Client{}
	res, err := client.Do(req)
	if err != nil {
		return "", err
	}
	defer res.Body.Close()

	body, _ := io.ReadAll(res.Body)

	println(string(body))

	var result map[string]interface{}
	err = json.Unmarshal(body, &result)
	if err != nil {
		return "", err
	}

	content, ok := extractCompletionContent(result)
	if !ok {
		return "AI error: no choices", nil
	}

	return cleanAIText(content), nil

}

// ================== EVALUATE ANSWER ==================
type evaluationResult struct {
	Score    int    `json:"score"`
	Feedback string `json:"feedback"`
	Ready    bool   `json:"ready"`
}

func Evaluate(question string, answer string) (int, string, bool) {

	prompt := "You are an interview evaluator. Return ONLY valid JSON with keys score, feedback, and ready. " +
		"Score must be an integer from 0 to 10. ready must be true if the candidate is interview-ready. " +
		"Question: " + question +
		" Candidate Answer: " + answer

	reqBody := map[string]interface{}{
		"model": "llama-3.3-70b-versatile",
		"messages": []map[string]string{
			{"role": "user", "content": prompt},
		},
	}

	jsonBody, _ := json.Marshal(reqBody)

	req, _ := http.NewRequest("POST",
		"https://api.groq.com/openai/v1/chat/completions",
		bytes.NewBuffer(jsonBody))

	req.Header.Set("Authorization", "Bearer "+groqAPIKey())
	req.Header.Set("Content-Type", "application/json")

	client := &http.Client{}
	res, err := client.Do(req)
	if err != nil {
		return 0, "AI error", false
	}
	defer res.Body.Close()

	body, _ := io.ReadAll(res.Body)

	var result map[string]interface{}
	if err := json.Unmarshal(body, &result); err != nil {
		return 0, "AI evaluation unavailable", false
	}

	content, ok := extractCompletionContent(result)
	if !ok {
		return 0, "AI evaluation unavailable", false
	}

	content = cleanAIText(content)

	var eval evaluationResult
	if err := json.Unmarshal([]byte(extractJSONObject(content)), &eval); err == nil {
		if eval.Score < 0 {
			eval.Score = 0
		}
		if eval.Score > 10 {
			eval.Score = 10
		}
		if eval.Feedback == "" {
			eval.Feedback = "AI evaluation returned no feedback"
		}
		if !eval.Ready {
			eval.Ready = eval.Score >= 7
		}
		return eval.Score, eval.Feedback, eval.Ready
	}

	score := scoreFromText(content)
	if content == "" {
		content = "AI evaluation unavailable"
	}

	return score, content, false
}

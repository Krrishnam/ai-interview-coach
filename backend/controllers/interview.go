package controllers

import (
	"ai-interview-coach/config"
	"ai-interview-coach/models"
	
	"ai-interview-coach/services"
	"net/http"

	"github.com/gin-gonic/gin"
)

func StartInterview(c *gin.Context) {
	var body struct {
		RoleID int `json:"role_id"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(400, gin.H{"error": "Invalid input"})
		return
	}

	user := c.GetString("user_id")

	id := services.StartInterview(user, body.RoleID)
	roleLabel := services.RoleLabel(body.RoleID)
	question, err := services.AskQuestion(roleLabel)
	if err != nil {
		question = "Tell me about a project you are proud of."
	}

	c.JSON(http.StatusOK, gin.H{
		"interview_id": id,
		"role":         roleLabel,
		"question":     question,
	})
}

func GetQuestion(c *gin.Context) {
	role := c.Query("role")
	interviewID := c.Query("interviewId")

	if interviewID != "" {
		if resolvedRole, err := services.GetInterviewRole(interviewID); err == nil && resolvedRole != "" {
			role = resolvedRole
		}
	}

	if role == "" {
		role = "software developer"
	}

	q, err := services.AskQuestion(role)
	if err != nil {
		c.JSON(500, gin.H{"error": err.Error()})
		return
	}

	c.JSON(200, gin.H{"question": q})
}

func SubmitAnswer(c *gin.Context) {
	var body struct {
		InterviewID string `json:"interview_id"`
		Question    string `json:"question"`
		Answer      string `json:"answer"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(400, gin.H{"error": "Invalid input"})
		return
	}

	score, feedback, ready, completed := services.SubmitAnswer(
		body.InterviewID,
		body.Question,
		body.Answer,
	)

	response := gin.H{
		"feedback":  feedback,
		"score":     score,
		"ready":     ready,
		"completed": completed,
	}

	if completed {
		response["question"] = "Interview completed"
		c.JSON(http.StatusOK, response)
		return
	}

	role, err := services.GetInterviewRole(body.InterviewID)
	if err != nil {
		response["question"] = "Could not load the next question"
		c.JSON(http.StatusOK, response)
		return
	}

	nextQuestion, err := services.AskQuestion(role)
	if err != nil {
		response["question"] = "Explain polymorphism with example"
		c.JSON(http.StatusOK, response)
		return
	}

	response["question"] = nextQuestion
	c.JSON(http.StatusOK, response)
}

func GetInterview(c *gin.Context) {
	interviewID := c.Param("id")
	userID := c.GetString("user_id")

	var interview models.Interview
	if err := config.DB.Get(&interview, `SELECT id,user_id,role_id,total_score,question_count,created_at FROM interviews WHERE id=$1 AND user_id=$2`, interviewID, userID); err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "interview not found"})
		return
	}

	var answers []models.Answer
	if err := config.DB.Select(&answers, `
		SELECT a.id,a.interview_id,a.question_text,a.user_answer,a.ai_feedback,a.score,a.created_at
		FROM interviews i
		JOIN answers a ON a.interview_id = i.id
		WHERE i.id = $1 AND i.user_id = $2
		ORDER BY a.created_at ASC`, interviewID, userID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not load interview details"})
		return
	}

	if answers == nil {
		answers = []models.Answer{}
	}

	c.JSON(http.StatusOK, gin.H{
		"interview": interview,
		"answers":   answers,
	})
}

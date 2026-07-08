package controllers

import (
	"ai-interview-coach/config"
	"ai-interview-coach/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetUserInterviews(c *gin.Context) {
	user := c.GetString("user_id")

	var data []models.Interview
	config.DB.Select(&data, "SELECT id,user_id,role_id,total_score,question_count,created_at FROM interviews WHERE user_id=$1 ORDER BY created_at DESC", user)

	c.JSON(http.StatusOK, data)
}

package routes

import (
	"ai-interview-coach/controllers"
	"ai-interview-coach/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {

	auth := r.Group("/auth")
	{
		auth.POST("/register", controllers.Register)
		auth.POST("/login", controllers.Login)
		auth.POST("/logout", controllers.Logout)
	}

	api := r.Group("/")
	api.Use(middleware.AuthMiddleware())
	{
		api.POST("/interview/start", controllers.StartInterview)
		api.GET("/interview/question", controllers.GetQuestion)
		api.GET("/interview/:id", controllers.GetInterview)
		api.POST("/interview/answer", controllers.SubmitAnswer)

		api.GET("/user/interviews", controllers.GetUserInterviews)
	}
}

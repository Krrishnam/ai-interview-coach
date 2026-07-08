package services

import (
	"ai-interview-coach/config"
	"time"

	"github.com/google/uuid"
)

func RoleLabel(roleID int) string {
	switch roleID {
	case 1:
		return "backend developer"
	case 2:
		return "full stack developer"
	case 3:
		return "ai ml engineer"
	default:
		return "software developer"
	}
}

func GetInterviewRole(interviewID string) (string, error) {
	var roleID int
	err := config.DB.Get(&roleID, "SELECT role_id FROM interviews WHERE id=$1", interviewID)
	if err != nil {
		return "", err
	}

	return RoleLabel(roleID), nil
}

func StartInterview(userID string, roleID int) string {
	id := uuid.New().String()

	config.DB.Exec(`INSERT INTO interviews 
	(id,user_id,role_id,total_score,question_count,created_at)
	VALUES ($1,$2,$3,$4,$5,$6)`,
		id, userID, roleID, 0, 0, time.Now())

	return id
}

// func GetNextQuestion(interviewID string, role string) string {
// 	return AskQuestion(role)
// }

func SubmitAnswer(interviewID, question, answer string) (int, string, bool, bool) {

	score, feedback, ready := Evaluate(question, answer)

	config.DB.Exec(`INSERT INTO answers
	(id,interview_id,question_text,user_answer,ai_feedback,score)
	VALUES ($1,$2,$3,$4,$5,$6)`,
		uuid.New().String(),
		interviewID, question, answer,
		feedback, score)

	config.DB.Exec(`UPDATE interviews
		SET total_score = COALESCE(total_score, 0) + $1,
			question_count = COALESCE(question_count, 0) + 1
		WHERE id = $2`, score, interviewID)

	var questionCount int
	_ = config.DB.Get(&questionCount, "SELECT COUNT(*) FROM answers WHERE interview_id=$1", interviewID)
	complete := questionCount >= 5

	return score, feedback, ready, complete
}

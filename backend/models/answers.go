package models

import "time"

// Answer represents each response given by user in interview
type Answer struct {
	ID          string    `db:"id" json:"id"`
	InterviewID string    `db:"interview_id" json:"interview_id"`
	Question    string    `db:"question_text" json:"question"`
	UserAnswer  string    `db:"user_answer" json:"user_answer"`
	AIFeedback  string    `db:"ai_feedback" json:"ai_feedback"`
	Score       int       `db:"score" json:"score"`
	CreatedAt   time.Time `db:"created_at" json:"created_at"`
}

package models

import "time"

type Interview struct {
	ID            string    `db:"id" json:"id"`
	UserID        string    `db:"user_id" json:"user_id"`
	RoleID        int       `db:"role_id" json:"role_id"`
	TotalScore    int       `db:"total_score" json:"total_score"`
	QuestionCount int       `db:"question_count" json:"question_count"`
	CreatedAt     time.Time `db:"created_at" json:"created_at"`
}

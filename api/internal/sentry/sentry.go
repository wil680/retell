package sentry

import (
	"encoding/json"
	"errors"
	"time"
)

type Webhook struct {
	Action string `json:"action"`
	Data   struct {
		Issue Issue `json:"issue"`
	} `json:"data"`
}

type Issue struct {
	ID        string    `json:"id"`
	Title     string    `json:"title"`
	FirstSeen time.Time `json:"firstSeen"`
	URL       string    `json:"web_url"`
	Project   struct {
		Slug string `json:"slug"`
	} `json:"project"`
}

func ParseWebhook(body []byte) (Webhook, error) {
	var webhook Webhook

	err := json.Unmarshal(body, &webhook)
	if err != nil {
		return Webhook{}, err
	}

	issue := webhook.Data.Issue
	if issue.ID == "" || issue.Title == "" || issue.Project.Slug == "" || issue.FirstSeen.IsZero() {
		return Webhook{}, errors.New("missing issue fields")
	}

	return webhook, nil
}

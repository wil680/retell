package sentry

import (
	"os"
	"testing"
	"time"
)

func TestParseWebhook(t *testing.T) {
	body, err := os.ReadFile("testdata/issue_created.json")
	if err != nil {
		t.Fatal(err)
	}

	webhook, err := ParseWebhook(body)
	if err != nil {
		t.Fatal(err)
	}

	issue := webhook.Data.Issue
	if webhook.Action != "created" {
		t.Errorf("got action %q", webhook.Action)
	}
	if issue.ID != "1234567890" {
		t.Errorf("got ID %q", issue.ID)
	}
	if issue.Title != "TypeError: Cannot read properties of undefined (reading 'total')" {
		t.Errorf("got title %q", issue.Title)
	}
	if issue.URL != "https://example.sentry.io/issues/1234567890/" {
		t.Errorf("got URL %q", issue.URL)
	}
	if issue.Project.Slug != "checkout-api" {
		t.Errorf("got project %q", issue.Project.Slug)
	}

	firstSeen := time.Date(2026, 12, 28, 3, 12, 0, 0, time.UTC)
	if !issue.FirstSeen.Equal(firstSeen) {
		t.Errorf("got first seen %v", issue.FirstSeen)
	}
}

func TestParseWebhookMissingFields(t *testing.T) {
	_, err := ParseWebhook([]byte(`{"action":"created"}`))
	if err == nil {
		t.Error("expected an error")
	}
}

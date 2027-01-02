package server

import (
	"encoding/json"
	"log"
	"net/http"
)

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message})
}

func writeServerError(w http.ResponseWriter, status int, message string, err error) {
	log.Printf("%s: %v", message, err)
	writeError(w, status, message)
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(v)
}

func writeStatus(w http.ResponseWriter, status int) {
	w.WriteHeader(status)
}

func decodeJSON(r *http.Request, input any) error {
	return json.NewDecoder(r.Body).Decode(input)
}
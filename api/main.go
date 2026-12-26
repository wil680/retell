package main

import (
	"context"
	"log"
	"net/http"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/joho/godotenv"

	"github.com/wil680/retell/api/internal/server"
)

func main() {
	// Load env, create db pool, read port, start server
	err := godotenv.Load()
	if err != nil {
		log.Println("no .env file, using the environment")
	}

	pool, err := pgxpool.New(context.Background(), os.Getenv("DATABASE_URL"))
	if err != nil {
		log.Fatalf("create db pool: %v", err)
	}
	defer pool.Close()

	port := os.Getenv("PORT")
	log.Printf("listening on :%s", port)

	err = http.ListenAndServe(":"+port, server.New(pool))
	if err != nil {
		log.Printf("server stopped: %v", err)
	}
}
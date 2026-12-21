package main

import (
	"backend/internal/database"
	"backend/internal/users"
	"log"
	"net/http"
)

func main() {
	db, err := database.ConnectDB()
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	usersRepo := users.NewPostgresRepository(db)
	usersServise := users.NewService(usersRepo)
	usersHandler := users.NewHandler(usersServise)

	http.HandleFunc("GET /api/users", usersHandler.GetAll)
	http.HandleFunc("GET /api/users/{id}", usersHandler.GetByID)

	log.Fatal(http.ListenAndServe(":8080", nil))
}

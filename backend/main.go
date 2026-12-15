package main

import (
	"backend/internal/database"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/http"
	"time"
)

type User struct {
	ID       int    `json:"id"`
	Email    string `json:"email"`
	Login string `json:"login"`
}

type User2 struct {
	ID int
	Date string
}

var ErrorInvalidUser = errors.New("user is not found")
var ErrorInvalidDate = errors.New("date is incorrect")

func activateSubscription(users []User2, user User2) (User2, error) {
	_, dateError := time.Parse(time.DateOnly, user.Date)
	
	if dateError != nil {
		return User2{}, ErrorInvalidDate
	}
	
	for i := range users {
	if users[i].ID == user.ID {
		return  user, nil
	}
  }
  return  User2{}, ErrorInvalidUser
}

func main() {
	users := []User2 {
		{ ID: 3, Date: "2026-07-07"},
		{ ID: 4, Date: "2026-07-07"},
		{ ID: 5, Date: "2026-07-07"},
		{ ID: 6, Date: "2026-07-07"},
		{ ID: 7, Date: "2026-07-07"},
	}

	cor, err := activateSubscription(users, User2{ ID: 3, Date: "2026-07-07"})

	if err != nil {
		fmt.Println("Error", err)
	} else {
		fmt.Println(cor)
	}

	

	db, err := database.ConnectDB()
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	log.Println("Database connected")

	http.HandleFunc("/api/users", func(w http.ResponseWriter, r *http.Request) {
		rows, err := db.Query("SELECT id, email, login FROM users")
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		defer rows.Close()

		users := []User{}

		for rows.Next() {
			var user User

			if err := rows.Scan(&user.ID, &user.Email, &user.Login); err != nil {
				http.Error(w, err.Error(), http.StatusInternalServerError)
				return
			}

			users = append(users, user)
		}

		if err := rows.Err(); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(users)
	})

	log.Fatal(http.ListenAndServe(":8080", nil))
}
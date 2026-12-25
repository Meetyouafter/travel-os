package httpapi

import (
	"backend/internal/shared"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"reflect"
	"strings"

	"github.com/go-playground/validator/v10"
)

var validate = newValidator()

func newValidator() *validator.Validate {
	v := validator.New(validator.WithRequiredStructEnabled())

	// 1. Используем имена полей из тега `json`, чтобы клиент видел "email", а не "Email"
	v.RegisterTagNameFunc(func(fld reflect.StructField) string {
		name := strings.SplitN(fld.Tag.Get("json"), ",", 2)[0]
		if name == "-" {
			return ""
		}
		return name
	})

	_ = v.RegisterValidation("lang", func(fl validator.FieldLevel) bool {
		lang, ok := fl.Field().Interface().(shared.Language)
		if !ok {
			return false
		}
		return lang.IsValid()
	})

	return v
}

// DecodeAndValidate читает JSON из запроса и сразу валидирует структуру
func DecodeAndValidate(r *http.Request, dst any) map[string]string {
	if err := json.NewDecoder(r.Body).Decode(dst); err != nil {
		return map[string]string{"body": "некорректный формат JSON"}
	}

	if err := validate.Struct(dst); err != nil {
		var valErrs validator.ValidationErrors
		if errors.As(err, &valErrs) {
			fields := make(map[string]string, len(valErrs))
			for _, fe := range valErrs {
				fields[fe.Field()] = formatValidationError(fe)
			}
			return fields
		}
		return map[string]string{"body": "ошибка валидации запроса"}
	}

	return nil
}

func formatValidationError(fe validator.FieldError) string {
	switch fe.Tag() {
	case "required":
		return "обязательное поле"
	case "email":
		return "некорректный email"
	case "min":
		return fmt.Sprintf("минимальная длина: %s", fe.Param())
	case "max":
		return fmt.Sprintf("максимальная длина: %s", fe.Param())
	case "lang":
		return "неподдерживаемый язык (доступны: ru, en)"
	default:
		return "некорректное значение"
	}
}

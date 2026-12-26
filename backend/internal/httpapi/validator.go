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

	v.RegisterTagNameFunc(func(fld reflect.StructField) string {
		name := strings.SplitN(fld.Tag.Get("json"), ",", 2)[0]
		if name == "-" {
			return ""
		}
		return name
	})

	_ = v.RegisterValidation("lang", func(fl validator.FieldLevel) bool {
		lang, ok := fl.Field().Interface().(shared.Language)
		return ok && lang.IsValid()
	})

	return v
}

func DecodeAndValidate(w http.ResponseWriter, r *http.Request, dst any) bool {
	if err := json.NewDecoder(r.Body).Decode(dst); err != nil {
		WriteError(w, ErrorCodeInvalidRequestBody, "Некорректный формат JSON", nil)
		return false
	}

	err := validate.Struct(dst)
	if err == nil {
		return true
	}

	var valErrs validator.ValidationErrors
	if errors.As(err, &valErrs) {
		details := make([]FieldErrorDetail, 0, len(valErrs))
		for _, fe := range valErrs {
			reason, msg := mapFieldError(fe)
			details = append(details, FieldErrorDetail{
				Field:   fe.Field(),
				Reason:  reason,
				Message: msg,
			})
		}
		WriteError(w, ErrorCodeValidationFailed, "Ошибка валидации данных", details)
		return false
	}

	WriteError(w, ErrorCodeValidationFailed, "Ошибка валидации данных", nil)
	return false
}

func mapFieldError(fe validator.FieldError) (ErrorReason, string) {
	switch fe.Tag() {
	case "required":
		return ErrorReasonRequired, "Поле обязательно для заполнения"
	case "email":
		return ErrorReasonInvalidFormat, "Некорректный формат email"
	case "min":
		return ErrorReasonIncorrectLength, fmt.Sprintf("Минимальная длина — %s символов", fe.Param())
	case "max":
		return ErrorReasonIncorrectLength, fmt.Sprintf("Максимальная длина — %s символов", fe.Param())
	case "lang":
		return ErrorReasonUnsupported, "Неподдерживаемый язык"
	default:
		return ErrorReasonInvalidFormat, "Некорректное значение"
	}
}

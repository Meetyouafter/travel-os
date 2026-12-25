package shared

type Language string

const (
	LanguageRu Language = "ru"
	LanguageEn Language = "en"
)

func (l Language) IsValid() bool {
	switch l {
	case LanguageRu, LanguageEn:
		return true
	default:
		return false
	}
}

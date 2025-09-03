package config

import (
	"fmt"
	"log"

	"github.com/spf13/viper"
)

// NewViper is a function to load config from config.json
func NewViper() *viper.Viper {
	config := viper.New()

	config.SetConfigName("config")
	config.SetConfigType("json")
	config.AddConfigPath("./../")
	config.AddConfigPath("./")
	err := config.ReadInConfig()

	if err != nil {
		log.Fatalf(fmt.Sprintf("unable to read config: %v", err))
	}

	return config
}

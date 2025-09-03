package config

import (
	"github.com/redis/go-redis/v9"
	"github.com/spf13/viper"
)

func NewRedis(config *viper.Viper) *redis.Client {
	return redis.NewClient(&redis.Options{
		Addr: config.GetString("redis.uri"),
		DB:   config.GetInt("redis.db"),
	})
}

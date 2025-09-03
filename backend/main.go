package main

import (
	"buscar/internal/config"
	"fmt"
	"log"
)

func main() {
	viper := config.NewViper()
	redis := config.NewRedis(viper)
	mongo := config.NewDatabase(viper)
	app := config.NewFiber(viper)

	config.Bootstrap(&config.BootstrapConfig{
		Viper: viper,
		Fiber: app,
		Redis: redis,
		Mongo: mongo,
	})

	webPort := viper.GetInt("web.port")
	err := app.Listen(fmt.Sprintf(":%d", webPort))
	if err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}

}

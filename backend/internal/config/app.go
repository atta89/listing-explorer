package config

import (
	http "buscar/internal/delivery/http/controller"
	"buscar/internal/delivery/http/route"
	"buscar/internal/repository"
	"buscar/internal/usecase"
	"buscar/internal/util"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/redis/go-redis/v9"
	"github.com/spf13/viper"
	"go.mongodb.org/mongo-driver/v2/mongo"
)

type BootstrapConfig struct {
	Viper *viper.Viper
	Fiber *fiber.App
	Redis *redis.Client
	Mongo *mongo.Database
}

func Bootstrap(config *BootstrapConfig) {
	listingUtil := util.NewListingUtil()

	listingRepository := repository.NewListingRepository(config.Mongo)

	listingUsecase := usecase.NewListingUsecase(listingRepository, listingUtil, config.Redis, time.Minute*10)

	listingController := http.NewListingController(listingUsecase, listingUtil)

	routeConfig := route.RouteConfig{
		App:               config.Fiber,
		ListingController: listingController,
	}
	routeConfig.Setup()
}

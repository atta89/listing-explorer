package config

import (
	"fmt"
	"log"

	"github.com/spf13/viper"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
)

func NewDatabase(config *viper.Viper) *mongo.Database {
	uri := config.GetString("mongodb.uri")
	database := config.GetString("mongodb.database")

	client, err := mongo.Connect(options.Client().ApplyURI(uri))
	if err != nil {
		log.Fatalf(fmt.Sprintf("unable to connect to MongoDB: %v", err))
	}

	return client.Database(database)
}

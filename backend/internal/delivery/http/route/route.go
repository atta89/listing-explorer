package route

import (
	http "buscar/internal/delivery/http/controller"

	"github.com/gofiber/fiber/v2"
)

type RouteConfig struct {
	App               *fiber.App
	ListingController *http.ListingController
}

func (c *RouteConfig) Setup() {
	c.SetupGuestRoutes()
}

func (c *RouteConfig) SetupGuestRoutes() {
	c.App.Get("/api/listings", c.ListingController.Search)
	c.App.Get("/api/listings/list", c.ListingController.List)
	c.App.Get("/api/listings/:id", c.ListingController.FindById)
}

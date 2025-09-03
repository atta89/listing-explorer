package http

import (
	"buscar/internal/model"
	"buscar/internal/usecase"
	"buscar/internal/util"

	"github.com/gofiber/fiber/v2"
)

type ListingController struct {
	ListingUsecase *usecase.ListingUsecase
	ListingUtil    *util.ListingUtil
}

func NewListingController(listingUsecase *usecase.ListingUsecase, listingUtil *util.ListingUtil) *ListingController {
	return &ListingController{
		ListingUsecase: listingUsecase,
		ListingUtil:    listingUtil,
	}
}

func (h *ListingController) Search(c *fiber.Ctx) error {
	minlat := c.QueryFloat("min_lat", h.ListingUtil.GetDefaultBox().Minlat)
	minlng := c.QueryFloat("min_lng", h.ListingUtil.GetDefaultBox().Minlng)
	maxlat := c.QueryFloat("max_lat", h.ListingUtil.GetDefaultBox().Maxlat)
	maxlng := c.QueryFloat("max_lng", h.ListingUtil.GetDefaultBox().Maxlng)
	zoom := c.QueryInt("zoom", h.ListingUtil.GetDefaultBox().Zoom)
	limit := c.QueryInt("limit", 500)

	res, total, err := h.ListingUsecase.Search(c.Context(), model.ListingRequest{
		Minlat: minlat,
		Minlng: minlng,
		Maxlat: maxlat,
		Maxlng: maxlng,
		Zoom:   zoom,
		Limit:  limit,
	})
	if err != nil {
		return err
	}
	return c.JSON(model.WebResponse[[]model.CompactListingResponse]{
		Data: res,
		Paging: &model.PageMetadata{
			Size:      len(res),
			TotalItem: total,
		}})
}

func (h *ListingController) List(c *fiber.Ctx) error {
	minlat := c.QueryFloat("min_lat", h.ListingUtil.GetDefaultBox().Minlat)
	minlng := c.QueryFloat("min_lng", h.ListingUtil.GetDefaultBox().Minlng)
	maxlat := c.QueryFloat("max_lat", h.ListingUtil.GetDefaultBox().Maxlat)
	maxlng := c.QueryFloat("max_lng", h.ListingUtil.GetDefaultBox().Maxlng)
	zoom := c.QueryInt("zoom", h.ListingUtil.GetDefaultBox().Zoom)
	limit := c.QueryInt("limit", 10)
	lastId := int64(c.QueryInt("last_id"))

	res, total, lastID, hasMore, err := h.ListingUsecase.List(c.Context(), model.ListingRequest{
		Minlat: minlat,
		Minlng: minlng,
		Maxlat: maxlat,
		Maxlng: maxlng,
		Zoom:   zoom,
		Limit:  limit,
		LastId: lastId,
	})
	if err != nil {
		return err
	}
	return c.JSON(model.WebResponse[[]model.ListingResponse]{
		Data: res,
		Paging: &model.PageMetadata{
			Size:      len(res),
			TotalItem: total,
			LastId:    lastID,
			HasMore:   hasMore,
		},
	})
}

func (h *ListingController) FindById(c *fiber.Ctx) error {
	id, err := c.ParamsInt("id")
	if err != nil {
		return err
	}

	res, err := h.ListingUsecase.FindById(c.Context(), int64(id))
	if err != nil {
		return err
	}

	return c.JSON(model.WebResponse[model.ListingResponse]{Data: res})
}

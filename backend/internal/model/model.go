package model

type WebResponse[T any] struct {
	Data   T             `json:"data"`
	Paging *PageMetadata `json:"paging,omitempty"`
	Errors string        `json:"errors,omitempty"`
}

type PageResponse[T any] struct {
	Data         []T          `json:"data,omitempty"`
	PageMetadata PageMetadata `json:"paging,omitempty"`
}

type PageMetadata struct {
	Size      int    `json:"size"`
	TotalItem int64  `json:"total_item"`
	LastId    *int64 `json:"last_id"`
	HasMore   *bool  `json:"has_more"`
}

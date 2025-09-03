# ---------------------
# Build Stage
# ---------------------
FROM golang:1.22-alpine AS builder

# Install dependencies
RUN apk add --no-cache git

# Set working directory
WORKDIR /app

# Copy go mod/sum first for caching
COPY go.mod go.sum ./
RUN go mod download

# Copy the source
COPY . .

# Build the Go Fiber app
RUN go build -o main .

# ---------------------
# Run Stage
# ---------------------
FROM alpine:latest

# Install required certificates
RUN apk add --no-cache ca-certificates

WORKDIR /root/

# Copy binary from builder
COPY --from=builder /app/main .

# Copy env/config files if needed
COPY config.json ./config.json

# Expose Fiber port
EXPOSE 8000

# Run the app
CMD ["./main"]

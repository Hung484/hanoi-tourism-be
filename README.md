# Hanoi Tourism Backend

Backend CMS and API for the Hanoi Tourism website, built with Strapi.

## Technologies Used

- Strapi (Headless CMS)
- PostgreSQL (Database)
- Node.js
- GraphQL and REST API
- AWS S3 (for media storage)

## Features

- Content management for attractions, activities, food guides, and restaurants
- Media library for images and other assets
- User authentication and permissions
- API for content delivery to frontend
- Multilingual content management
- Categorization and tagging of content

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run develop

# Build for production
npm run build

# Start production server
npm run start
```

## Project Structure

```
/api                  # API configurations
  /attraction         # Attraction content type
  /activity           # Activity content type
  /food               # Food content type
  /restaurant         # Restaurant content type
  /category           # Category content type
/config               # Strapi configurations
/database             # Database configurations
/public               # Public assets
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=hanoi_tourism
DATABASE_USERNAME=your_db_username
DATABASE_PASSWORD=your_db_password
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_ACCESS_SECRET=your_aws_secret_key
AWS_REGION=your_aws_region
AWS_BUCKET=your_aws_bucket
```
#!/bin/bash

# AWS Deployment Script for adamrendo.com
# Syncs build folder to S3 and invalidates CloudFront cache

set -e  # Exit on error

# Configuration
S3_BUCKET="s3://adamrendo.com"
CLOUDFRONT_ID="E1VGY6ANNROSAM"
BUILD_FOLDER="./build"
SKIP_BUILD=false

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --skip-build)
      SKIP_BUILD=true
      shift
      ;;
    *)
      echo "Unknown option: $1"
      echo "Usage: ./deploy.sh [--skip-build]"
      exit 1
      ;;
  esac
done

echo -e "${YELLOW}Starting deployment to adamrendo.com...${NC}"
echo ""

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
  echo -e "${RED}Error: AWS CLI is not installed${NC}"
  echo "Install it from: https://aws.amazon.com/cli/"
  exit 1
fi

# Check AWS SSO session (static keys never expired; SSO tokens do)
AWS_PROFILE="${AWS_PROFILE:-adamrendo-cli}"
export AWS_PROFILE

echo -e "${YELLOW}Checking AWS SSO session...${NC}"
if ! aws sts get-caller-identity &> /dev/null; then
  echo -e "${YELLOW}SSO session expired or missing. Logging in...${NC}"
  aws sso login --profile "$AWS_PROFILE"
fi

# Check if build folder exists
if [ ! -d "$BUILD_FOLDER" ]; then
  echo -e "${RED}Error: Build folder '$BUILD_FOLDER' not found${NC}"
  exit 1
fi

# Report vulnerabilities, but never change them mid-deploy: `npm audit fix`
# rewrites package-lock.json, so the artifact that ships would not be the one
# that was tested. Run `npm audit fix` deliberately, on its own, and commit it.
echo -e "${YELLOW}Step 1: Auditing dependencies (report only)...${NC}"
npm audit || echo -e "${YELLOW}Vulnerabilities found - review and fix them outside the deploy${NC}"
echo ""

# Build the project
if [ "$SKIP_BUILD" = false ]; then
  echo -e "${YELLOW}Step 2: Building project...${NC}"
  npm run build
  echo -e "${GREEN}✓ Build complete${NC}"
  echo ""
else
  echo -e "${YELLOW}Skipping build (--skip-build flag set)${NC}"
  echo ""
fi

# Sync to S3.
#
# Two passes, because Cache-Control is set at upload time and the two kinds of
# object want opposite answers:
#
#   fingerprinted assets (/_next/static/**, /_gen/**, images, fonts) can never
#   change under a given URL, so they get a year and `immutable` — a repeat
#   visitor revalidates none of them.
#
#   HTML, the sitemap and robots.txt DO change under a fixed URL, so they must
#   revalidate every time or a deploy would be invisible to anyone who has been
#   here before.
#
# --delete belongs on the first pass only: it is the one that walks the whole
# tree. Putting it on the second (which excludes almost everything) would wipe
# the bucket.
echo -e "${YELLOW}Step 3: Syncing to S3...${NC}"
aws s3 sync "$BUILD_FOLDER" "$S3_BUCKET" \
  --delete \
  --exact-timestamps \
  --exclude "*.html" --exclude "*.xml" --exclude "*.txt" \
  --cache-control "public,max-age=31536000,immutable"

aws s3 sync "$BUILD_FOLDER" "$S3_BUCKET" \
  --exact-timestamps \
  --exclude "*" \
  --include "*.html" \
  --cache-control "public,max-age=0,must-revalidate"

# .xml and .txt each on their own pass with an explicit charset: S3 guesses a
# type with none, and the feed and llms.txt hold non-ASCII text (ō, …) that a
# client could then misread.
aws s3 sync "$BUILD_FOLDER" "$S3_BUCKET" \
  --exact-timestamps \
  --exclude "*" \
  --include "*.xml" \
  --content-type "application/xml; charset=utf-8" \
  --cache-control "public,max-age=0,must-revalidate"

aws s3 sync "$BUILD_FOLDER" "$S3_BUCKET" \
  --exact-timestamps \
  --exclude "*" \
  --include "*.txt" \
  --content-type "text/plain; charset=utf-8" \
  --cache-control "public,max-age=0,must-revalidate"

if [ $? -eq 0 ]; then
  echo -e "${GREEN}✓ S3 sync complete${NC}"
  echo ""
else
  echo -e "${RED}Error: S3 sync failed${NC}"
  exit 1
fi

# Invalidate CloudFront.
#
# Kept as '/*' deliberately. Narrowing it to the mutable objects looks tempting
# now that everything else is fingerprinted, but invalidation paths match the
# REQUEST path, not the S3 key: with trailingSlash the browser asks for
# '/about/' while the object is '/about/index.html', and which of those
# CloudFront cached depends on how this distribution rewrites directory
# requests. Getting that wrong ships a deploy nobody can see. '/*' also counts
# as a single path against the 1000 free per month, so it costs nothing.
echo -e "${YELLOW}Step 4: Invalidating CloudFront cache...${NC}"
aws cloudfront create-invalidation \
  --distribution-id "$CLOUDFRONT_ID" \
  --paths '/*'

if [ $? -eq 0 ]; then
  echo -e "${GREEN}✓ CloudFront invalidation complete${NC}"
  echo ""
else
  echo -e "${RED}Error: CloudFront invalidation failed${NC}"
  exit 1
fi

echo -e "${GREEN}✓ Deployment successful!${NC}"
echo "Your site should be updated within a few minutes."

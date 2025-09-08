# Image Resizer API

# Project 1 

# A lightweight Express/TypeScript service that:
1. Accepts any image name inside assets/full
2. Resizes on first request
3. Serves cached copy afterwards 

# Quick srart
npm install
npm run build
npm start          # http://localhost:3000


# Endpoint 
GET /api/images?filename=<name>&width=<px>&height=<px>

# Scripts 
npm test
npm run lint 
npm run build
npm start

# Folder map
assets/full/ -> # originals
assets/thumb/ -> # generated

# Contraints 
1. width & height must be positive integers.
2. Missing parameters → 400
3. Image not found → 404


# Tech
Node · Express · Sharp · TypeScript · Jasmine

 
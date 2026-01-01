import express from 'express';
import {
  getCurrentAQI,
  getHistoricalAQI,
  getMultipleCitiesAQI,
  getWorstCities
} from '../controllers/aqiController.js';

const router = express.Router();

// @route   GET /api/aqi/current/:city
// @desc    Get current AQI for a city
// @access  Public
router.get('/current/:city', getCurrentAQI);

// @route   GET /api/aqi/historical/:city
// @desc    Get historical AQI data for a city
// @access  Public
router.get('/historical/:city', getHistoricalAQI);

// @route   POST /api/aqi/multiple
// @desc    Get AQI for multiple cities
// @access  Public
router.post('/multiple', getMultipleCitiesAQI);

// @route   GET /api/aqi/worst
// @desc    Get cities with worst AQI
// @access  Public
router.get('/worst', getWorstCities);

export default router;
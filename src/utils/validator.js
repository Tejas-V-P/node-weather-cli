class Validator {
  isValidCity(city) {
    if (!city || typeof city !== 'string') {
      return false;
    }
    
    // Remove extra whitespace and check if empty
    const trimmed = city.trim();
    if (trimmed.length === 0) {
      return false;
    }
    
    // Check for reasonable length (1-100 characters)
    if (trimmed.length > 100) {
      return false;
    }
    
    // Allow letters, spaces, hyphens, apostrophes, and periods
    const validCityRegex = /^[a-zA-Z\s\-'.]+$/;
    return validCityRegex.test(trimmed);
  }
}

module.exports = Validator;
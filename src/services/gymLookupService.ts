import { GymEquipmentProfile } from '../types/ai';

// Expo environment variables are available at build time
const GOOGLE_PLACES_API_KEY = (process.env as any)?.EXPO_PUBLIC_GOOGLE_PLACES_API_KEY || '';

export const gymLookupService = {
  async getGymEquipmentProfile(
    gymName: string,
    city?: string
  ): Promise<GymEquipmentProfile> {
    if (!GOOGLE_PLACES_API_KEY) {
      console.warn('Google Places API key not configured. Returning default profile.');
      return this.getDefaultProfile(gymName);
    }

    try {
      // Search for the gym using Google Places API
      const searchQuery = city ? `${gymName}, ${city}` : gymName;
      const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(searchQuery)}&type=gym&key=${GOOGLE_PLACES_API_KEY}`;
      
      const searchResponse = await fetch(searchUrl);
      const searchData = await searchResponse.json();

      if (searchData.results && searchData.results.length > 0) {
        const placeId = searchData.results[0].place_id;
        
        // Get place details
        const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,website,formatted_address&key=${GOOGLE_PLACES_API_KEY}`;
        const detailsResponse = await fetch(detailsUrl);
        const detailsData = await detailsResponse.json();

        const gym = detailsData.result;
        
        // Try to extract equipment info from website or description
        // For now, we'll return a profile with common assumptions
        return {
          gymDisplayName: gym.name || gymName,
          equipmentCategories: ['free_weights', 'machines', 'cardio'],
          commonMachines: [
            'Smith Machine',
            'Cable Machine',
            'Leg Press',
            'Lat Pulldown',
            'Chest Press Machine',
          ],
          notes: gym.website 
            ? `Found gym information. Visit ${gym.website} for equipment details.`
            : 'Gym found. Equipment list may need manual verification.',
        };
      }

      return this.getDefaultProfile(gymName);
    } catch (error) {
      console.error('Error looking up gym:', error);
      return this.getDefaultProfile(gymName);
    }
  },

  getDefaultProfile(gymName: string): GymEquipmentProfile {
    return {
      gymDisplayName: gymName,
      equipmentCategories: ['free_weights', 'machines', 'cardio'],
      commonMachines: [],
      notes: 'Gym information not available. Please manually select available equipment categories.',
    };
  },

  standardizeEquipment(categories: string[]): string {
    // Map user-selected categories to plan service equipment types
    const hasFreeWeights = categories.includes('free_weights') || categories.includes('dumbbells') || categories.includes('barbells');
    const hasMachines = categories.includes('machines');
    const hasCardio = categories.includes('cardio');
    const hasBodyweight = categories.includes('bodyweight');

    if (hasFreeWeights && hasMachines) {
      return 'full_gym';
    } else if (hasFreeWeights && !hasMachines) {
      return 'limited_gym';
    } else if (hasBodyweight && !hasFreeWeights) {
      return 'bodyweight_only';
    } else if (hasMachines && !hasFreeWeights) {
      return 'machines_only';
    } else {
      return 'limited_gym';
    }
  },
};


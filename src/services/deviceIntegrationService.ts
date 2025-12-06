import {
  DeviceIntegrationSource,
  DeviceTrainingDataSummary,
} from '@/types';

// TODO: Replace with actual API base URL
const API_BASE_URL = 'https://api.aifitplanner.com'; // TODO: Set via EXPO_PUBLIC_API_URL

type DeviceProvider = 'appleHealth' | 'googleFit' | 'whoop' | 'other';

class DeviceIntegrationService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          // Authorization: `Bearer ${token}`,
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      return response.json();
    } catch (error) {
      // Return empty/mock data if API is not available (for development)
      console.warn(`API call failed for ${endpoint}, using mock data:`, error);
      return {} as T;
    }
  }

  /**
   * Links a device provider (Apple Health, Google Fit, etc.)
   * TODO: Implement actual OAuth flow for each provider
   */
  async linkProvider(provider: DeviceProvider): Promise<DeviceIntegrationSource> {
    // TODO: For Apple Health, use HealthKit bridge
    // TODO: For Google Fit, use Google Fit API OAuth
    // TODO: For WHOOP, use WHOOP API OAuth
    
    // This is a stub - real implementation would:
    // 1. Open OAuth flow for the provider
    // 2. Get authorization token
    // 3. Store token securely
    // 4. Register integration with backend
    
    return this.request<DeviceIntegrationSource>('/api/device-integrations', {
      method: 'POST',
      body: JSON.stringify({ provider }),
    });
  }

  /**
   * Unlinks a device provider
   */
  async unlinkProvider(integrationId: string): Promise<void> {
    // TODO: Revoke OAuth token with provider
    // TODO: Remove integration from backend
    
    return this.request<void>(`/api/device-integrations/${integrationId}`, {
      method: 'DELETE',
    });
  }

  /**
   * Syncs recent data from a provider
   */
  async syncRecentData(provider: DeviceProvider): Promise<void> {
    // TODO: For Apple Health, use HealthKit to read data
    // TODO: For Google Fit, use Google Fit API
    // TODO: For WHOOP, use WHOOP API
    
    // This would:
    // 1. Fetch data from provider API
    // 2. Transform to DeviceTrainingDataSummary format
    // 3. Send to backend for storage
    
    return this.request<void>(`/api/device-integrations/${provider}/sync`, {
      method: 'POST',
    });
  }

  /**
   * Gets daily summary from device data
   */
  async getDailySummary(date: string): Promise<DeviceTrainingDataSummary | null> {
    // TODO: Implement real API call
    // This would aggregate data from all linked providers for the date
    
    return this.request<DeviceTrainingDataSummary | null>(
      `/api/device-integrations/summary?date=${date}`
    );
  }

  /**
   * Gets all linked integrations for the user
   */
  async getLinkedIntegrations(): Promise<DeviceIntegrationSource[]> {
    // TODO: Implement real API call
    return this.request<DeviceIntegrationSource[]>('/api/device-integrations');
  }

  /**
   * HealthKit integration helper (iOS only)
   * TODO: Implement using expo-health or react-native-health
   */
  async linkAppleHealth(): Promise<DeviceIntegrationSource> {
    // Example implementation would use:
    // import { requestPermissions, readData } from 'expo-health';
    // 
    // const permissions = await requestPermissions(['workout', 'heartRate']);
    // if (permissions.granted) {
    //   // Read workout data
    //   const workouts = await readData('workout', { startDate, endDate });
    //   // Transform and send to backend
    // }
    
    return this.linkProvider('appleHealth');
  }

  /**
   * Google Fit integration helper (Android/iOS)
   * TODO: Implement using Google Fit API
   */
  async linkGoogleFit(): Promise<DeviceIntegrationSource> {
    // Example implementation would use:
    // import { GoogleSignin } from '@react-native-google-signin/google-signin';
    // import { Fitness } from '@react-native-google-fit';
    //
    // await GoogleSignin.signIn();
    // const fitness = new Fitness();
    // await fitness.authorize();
    // const data = await fitness.getDailyStepCountSamples({...});
    
    return this.linkProvider('googleFit');
  }
}

export const deviceIntegrationService = new DeviceIntegrationService();


import { userService, roleService, type User, type UserCreateRequest } from './userService';
import { partnerService, agentService, type Partner, type Agent } from './partnerService';
import { bookingService, type Booking, type BookingCreateRequest } from './bookingService';
import { apiService } from './api';

export interface TestResult {
  testName: string;
  endpoint: string;
  method: string;
  status: 'pending' | 'success' | 'failed' | 'skipped';
  responseTime?: number;
  error?: string;
  data?: any;
  timestamp: string;
}

export interface TestSuite {
  name: string;
  description: string;
  tests: TestResult[];
  status: 'pending' | 'running' | 'completed' | 'failed';
  startTime?: string;
  endTime?: string;
  totalTests: number;
  passedTests: number;
  failedTests: number;
}

export interface TestSession {
  id: string;
  startTime: string;
  endTime?: string;
  status: 'running' | 'completed' | 'failed';
  suites: TestSuite[];
  summary: {
    totalSuites: number;
    totalTests: number;
    passedTests: number;
    failedTests: number;
    averageResponseTime: number;
  };
  createdTestData: {
    users: number[];
    partners: number[];
    agents: number[];
    bookings: (number | string)[];
  };
}

// Constants for better maintainability
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const FUTURE_TRAVEL_DAYS = 7;

// Health check endpoints configuration
const HEALTH_CHECK_ENDPOINTS = [
  { name: 'API Gateway', url: '/actuator/health' },
  { name: 'User Service', url: '/api/v1/users/health' },
  { name: 'Partner Service', url: '/api/v1/partners/health' },
  { name: 'Booking Service', url: '/api/v1/bookings/health' },
  { name: 'Product Service', url: '/api/v1/products/health' },
  { name: 'Location Service', url: '/api/v1/locations/health' }
] as const;

/**
 * Generates a secure random password for test users
 * @returns A cryptographically secure random password
 */
function generateSecureTestPassword(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, byte => chars[byte % chars.length]).join('');
}

/**
 * Captures comprehensive error information for debugging
 * @param error - The caught error object
 * @returns Formatted error message with context
 */
function captureErrorDetails(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}: ${error.message}${error.stack ? `\nStack: ${error.stack}` : ''}`;
  }
  if (typeof error === 'string') {
    return error;
  }
  return `Unknown error: ${JSON.stringify(error)}`;
}

export class ApiTestService {
  private testSession: TestSession | null = null;
  private onProgressUpdate?: (session: TestSession) => void;

  setProgressCallback(callback: (session: TestSession) => void) {
    this.onProgressUpdate = callback;
  }

  private updateProgress() {
    if (this.testSession && this.onProgressUpdate) {
      this.onProgressUpdate({ ...this.testSession });
    }
  }

  /**
   * Executes a single test with comprehensive error handling and timing
   * @param testName - Human-readable name of the test
   * @param endpoint - API endpoint being tested
   * @param method - HTTP method (GET, POST, etc.)
   * @param testFunction - Function that performs the actual test
   * @returns TestResult with status, timing, and error information
   *
   * Error Handling:
   * - Captures network timeouts and connection errors
   * - Preserves full error context including stack traces
   * - Measures response time even for failed requests
   * - Handles both Error objects and string errors
   */
  private async executeTest(
    testName: string,
    endpoint: string,
    method: string,
    testFunction: () => Promise<any>
  ): Promise<TestResult> {
    const startTime = Date.now();
    const test: TestResult = {
      testName,
      endpoint,
      method,
      status: 'pending',
      timestamp: new Date().toISOString()
    };

    try {
      const result = await testFunction();
      const responseTime = Date.now() - startTime;

      return {
        ...test,
        status: 'success',
        responseTime,
        data: result
      };
    } catch (error: unknown) {
      const responseTime = Date.now() - startTime;
      const errorDetails = captureErrorDetails(error);

      return {
        ...test,
        status: 'failed',
        responseTime,
        error: errorDetails
      };
    }
  }

  private async testUserService(): Promise<TestSuite> {
    const suite: TestSuite = {
      name: 'User Service',
      description: 'Test user management, authentication, and role operations',
      tests: [],
      status: 'running',
      startTime: new Date().toISOString(),
      totalTests: 0,
      passedTests: 0,
      failedTests: 0
    };

    // Test 1: Get all users
    const getUsersTest = await this.executeTest(
      'Get All Users',
      '/api/v1/users',
      'GET',
      () => userService.getAllUsers()
    );
    suite.tests.push(getUsersTest);

    // Test 2: Create a test user
    let createdUserId: number | null = null;
    const createUserTest = await this.executeTest(
      'Create Test User',
      '/api/v1/users',
      'POST',
      async () => {
        const securePassword = generateSecureTestPassword();
        const testUser: UserCreateRequest = {
          username: `testuser_${Date.now()}`,
          email: `test_${Date.now()}@uhuru-travel.com`,
          firstName: 'Test',
          lastName: 'User',
          password: securePassword,
          confirmPassword: securePassword,
          roles: [3], // Regular user role
          phoneNumber: '+27123456789'
        };
        const result = await userService.createUser(testUser);

        // Validate user ID type before storing
        if (typeof result.id === 'number' && result.id > 0) {
          createdUserId = result.id;
          this.testSession!.createdTestData.users.push(result.id);
        } else {
          throw new Error(`Invalid user ID returned: ${result.id}`);
        }

        return result;
      }
    );
    suite.tests.push(createUserTest);

    // Test 3: Get user by ID (if user was created)
    if (createdUserId && createUserTest.status === 'success') {
      const getUserByIdTest = await this.executeTest(
        'Get User By ID',
        `/api/v1/users/${createdUserId}`,
        'GET',
        () => userService.getUserById(createdUserId!)
      );
      suite.tests.push(getUserByIdTest);
    }

    // Test 4: Get all roles
    const getRolesTest = await this.executeTest(
      'Get All Roles',
      '/api/v1/roles',
      'GET',
      () => roleService.getAllRoles()
    );
    suite.tests.push(getRolesTest);

    suite.endTime = new Date().toISOString();
    suite.status = 'completed';
    suite.totalTests = suite.tests.length;
    suite.passedTests = suite.tests.filter(t => t.status === 'success').length;
    suite.failedTests = suite.tests.filter(t => t.status === 'failed').length;

    return suite;
  }

  private async testPartnerService(): Promise<TestSuite> {
    const suite: TestSuite = {
      name: 'Partner Service',
      description: 'Test partner and agent management operations',
      tests: [],
      status: 'running',
      startTime: new Date().toISOString(),
      totalTests: 0,
      passedTests: 0,
      failedTests: 0
    };

    // Test 1: Get all partners
    const getPartnersTest = await this.executeTest(
      'Get All Partners',
      '/api/v1/partners',
      'GET',
      () => partnerService.getAllPartners()
    );
    suite.tests.push(getPartnersTest);

    // Test 2: Create a test partner
    let createdPartnerId: number | null = null;
    const createPartnerTest = await this.executeTest(
      'Create Test Partner',
      '/api/v1/partners',
      'POST',
      async () => {
        const testPartner: Omit<Partner, 'id' | 'createdAt' | 'updatedAt'> = {
          partnerName: `Test Partner ${Date.now()}`,
          sector: 'Tourism',
          country: 'South Africa',
          city: 'Cape Town',
          active: true
        };
        const result = await partnerService.createPartner(testPartner);
        createdPartnerId = result.id!;
        this.testSession!.createdTestData.partners.push(result.id!);
        return result;
      }
    );
    suite.tests.push(createPartnerTest);

    // Test 3: Get all agents
    const getAgentsTest = await this.executeTest(
      'Get All Agents',
      '/api/v1/agents',
      'GET',
      () => agentService.getAllAgents()
    );
    suite.tests.push(getAgentsTest);

    // Test 4: Create a test agent (if partner was created)
    if (createdPartnerId && createPartnerTest.status === 'success') {
      const createAgentTest = await this.executeTest(
        'Create Test Agent',
        '/api/v1/agents',
        'POST',
        async () => {
          const testAgent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt' | 'partnerName'> = {
            partnerId: createdPartnerId!,
            firstName: 'Test',
            surname: 'Agent',
            email: `agent_${Date.now()}@uhuru-travel.com`,
            contactNumber: '+27987654321',
            agentName: `Test Agent ${Date.now()}`,
            active: true,
            staffCode: `AG${Date.now()}`
          };
          const result = await agentService.createAgent(testAgent);
          this.testSession!.createdTestData.agents.push(result.id!);
          return result;
        }
      );
      suite.tests.push(createAgentTest);
    }

    suite.endTime = new Date().toISOString();
    suite.status = 'completed';
    suite.totalTests = suite.tests.length;
    suite.passedTests = suite.tests.filter(t => t.status === 'success').length;
    suite.failedTests = suite.tests.filter(t => t.status === 'failed').length;

    return suite;
  }

  private async testBookingService(): Promise<TestSuite> {
    const suite: TestSuite = {
      name: 'Booking Service',
      description: 'Test booking creation, management, and status operations',
      tests: [],
      status: 'running',
      startTime: new Date().toISOString(),
      totalTests: 0,
      passedTests: 0,
      failedTests: 0
    };

    // Test 1: Get all bookings
    const getBookingsTest = await this.executeTest(
      'Get All Bookings',
      '/api/v1/bookings',
      'GET',
      () => bookingService.getAllBookings()
    );
    suite.tests.push(getBookingsTest);

    // Test 2: Create a test booking
    let createdBookingId: number | string | null = null;
    const createBookingTest = await this.executeTest(
      'Create Test Booking',
      '/api/v1/bookings',
      'POST',
      async () => {
        const futureDate = new Date(Date.now() + (FUTURE_TRAVEL_DAYS * MS_PER_DAY));
        const testBooking: BookingCreateRequest = {
          customerName: 'Test Customer',
          customerEmail: `customer_${Date.now()}@example.com`,
          customerPhone: '+27123456789',
          productId: 1,
          travelDate: futureDate.toISOString().split('T')[0],
          numberOfPeople: 2,
          totalAmount: 1500.00,
          currency: 'ZAR',
          specialRequests: 'Test booking for API validation'
        };
        const result = await bookingService.createBooking(testBooking);

        // Validate booking ID type before storing
        if ((typeof result.id === 'number' && result.id > 0) ||
            (typeof result.id === 'string' && result.id.length > 0)) {
          createdBookingId = result.id;
          this.testSession!.createdTestData.bookings.push(result.id);
        } else {
          throw new Error(`Invalid booking ID returned: ${result.id}`);
        }

        return result;
      }
    );
    suite.tests.push(createBookingTest);

    // Test 3: Get booking by ID (if booking was created)
    if (createdBookingId && createBookingTest.status === 'success') {
      const getBookingByIdTest = await this.executeTest(
        'Get Booking By ID',
        `/api/v1/bookings/${createdBookingId}`,
        'GET',
        () => bookingService.getBookingById(createdBookingId!)
      );
      suite.tests.push(getBookingByIdTest);
    }

    // Test 4: Get booking stats
    const getBookingStatsTest = await this.executeTest(
      'Get Booking Statistics',
      '/api/v1/bookings/stats',
      'GET',
      () => bookingService.getBookingStats()
    );
    suite.tests.push(getBookingStatsTest);

    suite.endTime = new Date().toISOString();
    suite.status = 'completed';
    suite.totalTests = suite.tests.length;
    suite.passedTests = suite.tests.filter(t => t.status === 'success').length;
    suite.failedTests = suite.tests.filter(t => t.status === 'failed').length;

    return suite;
  }

  private async testLocationService(): Promise<TestSuite> {
    const suite: TestSuite = {
      name: 'Location Service',
      description: 'Test location, city, and region management operations',
      tests: [],
      status: 'running',
      startTime: new Date().toISOString(),
      totalTests: 0,
      passedTests: 0,
      failedTests: 0
    };

    // Test 1: Get all cities
    const getCitiesTest = await this.executeTest(
      'Get All Cities',
      '/api/v1/cities',
      'GET',
      () => apiService.get('/api/v1/cities')
    );
    suite.tests.push(getCitiesTest);

    // Test 2: Get all regions
    const getRegionsTest = await this.executeTest(
      'Get All Regions',
      '/api/v1/regions',
      'GET',
      () => apiService.get('/api/v1/regions')
    );
    suite.tests.push(getRegionsTest);

    // Test 3: Get all locations
    const getLocationsTest = await this.executeTest(
      'Get All Locations',
      '/api/v1/locations',
      'GET',
      () => apiService.get('/api/v1/locations')
    );
    suite.tests.push(getLocationsTest);

    suite.endTime = new Date().toISOString();
    suite.status = 'completed';
    suite.totalTests = suite.tests.length;
    suite.passedTests = suite.tests.filter(t => t.status === 'success').length;
    suite.failedTests = suite.tests.filter(t => t.status === 'failed').length;

    return suite;
  }

  private async testProductService(): Promise<TestSuite> {
    const suite: TestSuite = {
      name: 'Product Service',
      description: 'Test product categories and product management operations',
      tests: [],
      status: 'running',
      startTime: new Date().toISOString(),
      totalTests: 0,
      passedTests: 0,
      failedTests: 0
    };

    // Test 1: Get all product categories
    const getCategoriesTest = await this.executeTest(
      'Get Product Categories',
      '/api/v1/products/categories',
      'GET',
      () => apiService.get('/api/v1/products/categories')
    );
    suite.tests.push(getCategoriesTest);

    // Test 2: Get all products
    const getProductsTest = await this.executeTest(
      'Get All Products',
      '/api/v1/products',
      'GET',
      () => apiService.get('/api/v1/products')
    );
    suite.tests.push(getProductsTest);

    suite.endTime = new Date().toISOString();
    suite.status = 'completed';
    suite.totalTests = suite.tests.length;
    suite.passedTests = suite.tests.filter(t => t.status === 'success').length;
    suite.failedTests = suite.tests.filter(t => t.status === 'failed').length;

    return suite;
  }

  private async testHealthChecks(): Promise<TestSuite> {
    const suite: TestSuite = {
      name: 'Health Checks',
      description: 'Test all microservice health endpoints',
      tests: [],
      status: 'running',
      startTime: new Date().toISOString(),
      totalTests: 0,
      passedTests: 0,
      failedTests: 0
    };

    for (const service of HEALTH_CHECK_ENDPOINTS) {
      const healthTest = await this.executeTest(
        `${service.name} Health Check`,
        service.url,
        'GET',
        () => apiService.get(service.url)
      );
      suite.tests.push(healthTest);
    }

    suite.endTime = new Date().toISOString();
    suite.status = 'completed';
    suite.totalTests = suite.tests.length;
    suite.passedTests = suite.tests.filter(t => t.status === 'success').length;
    suite.failedTests = suite.tests.filter(t => t.status === 'failed').length;

    return suite;
  }

  async runFullTestSuite(): Promise<TestSession> {
    this.testSession = {
      id: `test_${Date.now()}`,
      startTime: new Date().toISOString(),
      status: 'running',
      suites: [],
      summary: {
        totalSuites: 0,
        totalTests: 0,
        passedTests: 0,
        failedTests: 0,
        averageResponseTime: 0
      },
      createdTestData: {
        users: [],
        partners: [],
        agents: [],
        bookings: []
      }
    };

    try {
      // Run independent test suites concurrently for better performance
      const independentSuites = await Promise.all([
        this.testHealthChecks(),
        this.testLocationService(),
        this.testProductService()
      ]);

      // Add independent suites to session
      for (const suite of independentSuites) {
        this.testSession.suites.push(suite);
        this.updateProgress();
      }

      // Run dependent test suites sequentially (they create test data)
      try {
        const userSuite = await this.testUserService();
        this.testSession.suites.push(userSuite);
        this.updateProgress();
      } catch (error) {
        throw new Error(`User Service tests failed: ${captureErrorDetails(error)}`);
      }

      try {
        const partnerSuite = await this.testPartnerService();
        this.testSession.suites.push(partnerSuite);
        this.updateProgress();
      } catch (error) {
        throw new Error(`Partner Service tests failed: ${captureErrorDetails(error)}`);
      }

      try {
        const bookingSuite = await this.testBookingService();
        this.testSession.suites.push(bookingSuite);
        this.updateProgress();
      } catch (error) {
        throw new Error(`Booking Service tests failed: ${captureErrorDetails(error)}`);
      }

      // Calculate summary
      this.calculateSummary();

      this.testSession.endTime = new Date().toISOString();
      this.testSession.status = 'completed';
      this.updateProgress();

    } catch (error) {
      this.testSession.status = 'failed';
      this.testSession.endTime = new Date().toISOString();
      this.updateProgress();
      throw error;
    }

    return this.testSession;
  }

  private calculateSummary() {
    if (!this.testSession) return;

    const allTests = this.testSession.suites.flatMap(suite => suite.tests);
    const responseTimes = allTests
      .filter(test => test.responseTime !== undefined)
      .map(test => test.responseTime!);

    this.testSession.summary = {
      totalSuites: this.testSession.suites.length,
      totalTests: allTests.length,
      passedTests: allTests.filter(test => test.status === 'success').length,
      failedTests: allTests.filter(test => test.status === 'failed').length,
      averageResponseTime: responseTimes.length > 0 
        ? Math.round(responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length)
        : 0
    };
  }

  /**
   * Cleans up all test data created during the test session
   *
   * Cleanup Order (to respect foreign key constraints):
   * 1. Bookings (may reference partners/agents)
   * 2. Agents (reference partners)
   * 3. Partners
   * 4. Users
   *
   * @throws Error if cleanup fails for any resource
   */
  async cleanupTestData(): Promise<void> {
    if (!this.testSession) {
      console.log('No test session found, nothing to clean up');
      return;
    }

    console.log('🧹 Starting test data cleanup...');
    const { createdTestData } = this.testSession;
    const cleanupResults = {
      bookings: { success: 0, failed: 0, errors: [] as string[] },
      agents: { success: 0, failed: 0, errors: [] as string[] },
      partners: { success: 0, failed: 0, errors: [] as string[] },
      users: { success: 0, failed: 0, errors: [] as string[] }
    };

    // 1. Clean up bookings first
    for (const bookingId of createdTestData.bookings) {
      try {
        await bookingService.deleteBooking(bookingId);
        cleanupResults.bookings.success++;
        console.log(`✅ Deleted booking: ${bookingId}`);
      } catch (error) {
        const errorMsg = `Failed to delete booking ${bookingId}: ${captureErrorDetails(error)}`;
        cleanupResults.bookings.failed++;
        cleanupResults.bookings.errors.push(errorMsg);
        console.error(`❌ ${errorMsg}`);
      }
    }

    // 2. Clean up agents
    for (const agentId of createdTestData.agents) {
      try {
        await agentService.deleteAgent(agentId);
        cleanupResults.agents.success++;
        console.log(`✅ Deleted agent: ${agentId}`);
      } catch (error) {
        const errorMsg = `Failed to delete agent ${agentId}: ${captureErrorDetails(error)}`;
        cleanupResults.agents.failed++;
        cleanupResults.agents.errors.push(errorMsg);
        console.error(`❌ ${errorMsg}`);
      }
    }

    // 3. Clean up partners
    for (const partnerId of createdTestData.partners) {
      try {
        await partnerService.deletePartner(partnerId);
        cleanupResults.partners.success++;
        console.log(`✅ Deleted partner: ${partnerId}`);
      } catch (error) {
        const errorMsg = `Failed to delete partner ${partnerId}: ${captureErrorDetails(error)}`;
        cleanupResults.partners.failed++;
        cleanupResults.partners.errors.push(errorMsg);
        console.error(`❌ ${errorMsg}`);
      }
    }

    // 4. Clean up users last
    for (const userId of createdTestData.users) {
      try {
        await userService.deleteUser(userId);
        cleanupResults.users.success++;
        console.log(`✅ Deleted user: ${userId}`);
      } catch (error) {
        const errorMsg = `Failed to delete user ${userId}: ${captureErrorDetails(error)}`;
        cleanupResults.users.failed++;
        cleanupResults.users.errors.push(errorMsg);
        console.error(`❌ ${errorMsg}`);
      }
    }

    // Report cleanup summary
    const totalSuccess = Object.values(cleanupResults).reduce((sum, result) => sum + result.success, 0);
    const totalFailed = Object.values(cleanupResults).reduce((sum, result) => sum + result.failed, 0);
    const allErrors = Object.values(cleanupResults).flatMap(result => result.errors);

    console.log(`🧹 Cleanup completed: ${totalSuccess} successful, ${totalFailed} failed`);

    if (allErrors.length > 0) {
      console.warn('Cleanup errors:', allErrors);
      throw new Error(`Cleanup partially failed: ${allErrors.join('; ')}`);
    }
  }

  exportResults(): string {
    if (!this.testSession) return '';

    return JSON.stringify(this.testSession, null, 2);
  }
}

export const apiTestService = new ApiTestService();

import { HealthController } from './health.controller';

describe('HealthController version', () => {
  it('returns the release identity and environment', () => {
    const healthService = {
      getReleaseInfo: () => ({ version: 'v1.2.3', gitSha: 'abc1234' }),
    };
    const controller = new HealthController(
      healthService as never,
      {} as never,
      {} as never,
      {} as never,
    );

    expect(controller.getVersion()).toEqual({
      status: 'ok',
      version: 'v1.2.3',
      gitSha: 'abc1234',
      environment: expect.any(String),
    });
  });
});

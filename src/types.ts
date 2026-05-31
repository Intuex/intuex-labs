/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SystemMetrics {
  health: number;
  power: number;
  sensors: number;
  mobility: number;
}

export interface Capability {
  id: string;
  name: string;
  value: number; // 0 to 100
  max: number;
}

export interface SystemStatus {
  status: 'OPERATIONAL' | 'OFFLINE' | 'WARNING' | 'CALIBRATING';
  temperature: number;
  cpuLoad: number;
  secureLink: boolean;
}
